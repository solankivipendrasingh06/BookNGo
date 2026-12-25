import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Session from '../models/Session.js';
import { createAccessToken, createRefreshToken, hashToken } from '../utils/tokens.js';

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict',
  path: '/api/auth',
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

const publicUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  favorites: user.favorites,
});

const startSession = async (user, req, res) => {
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  const session = await Session.create({
    userId: user._id,
    refreshTokenHash: 'pending',
    userAgent: req.get('user-agent') || '',
    ipAddress: req.ip || '',
    expiresAt,
  });
  const refreshToken = createRefreshToken(user._id, session._id);
  session.refreshTokenHash = hashToken(refreshToken);
  await session.save();
  res.cookie('refreshToken', refreshToken, cookieOptions);
  return { accessToken: createAccessToken(user), user: publicUser(user) };
};

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password || password.length < 6) return res.status(400).json({ success: false, message: 'Name, email and a 6-character password are required' });
    if (await User.findOne({ email: email.toLowerCase() })) return res.status(409).json({ success: false, message: 'Email is already registered' });
    const user = await User.create({ name, email: email.toLowerCase(), passwordHash: await bcrypt.hash(password, 12) });
    res.status(201).json({ success: true, ...(await startSession(user, req, res)) });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: email?.toLowerCase() }).select('+passwordHash');
    if (!user || !(await bcrypt.compare(password || '', user.passwordHash))) return res.status(401).json({ success: false, message: 'Invalid email or password' });
    res.json({ success: true, ...(await startSession(user, req, res)) });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const refresh = async (req, res) => {
  const refreshToken = req.cookies.refreshToken;
  if (!refreshToken) return res.status(401).json({ success: false, message: 'Refresh session missing' });
  try {
    const payload = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
    const session = await Session.findById(payload.sessionId);
    if (!session || !session.isValid || String(session.userId) !== payload.userId || session.refreshTokenHash !== hashToken(refreshToken)) {
      if (session) { session.isValid = false; await session.save(); }
      res.clearCookie('refreshToken', { path: '/api/auth' });
      return res.status(401).json({ success: false, message: 'Refresh token reuse detected' });
    }
    const user = await User.findById(payload.userId);
    if (!user) return res.status(401).json({ success: false, message: 'User not found' });
    const rotatedToken = createRefreshToken(user._id, session._id);
    session.refreshTokenHash = hashToken(rotatedToken);
    session.expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    await session.save();
    res.cookie('refreshToken', rotatedToken, cookieOptions);
    res.json({ success: true, accessToken: createAccessToken(user), user: publicUser(user) });
  } catch {
    res.clearCookie('refreshToken', { path: '/api/auth' });
    res.status(401).json({ success: false, message: 'Invalid refresh session' });
  }
};

export const logout = async (req, res) => {
  const refreshToken = req.cookies.refreshToken;
  if (refreshToken) {
    try {
      const payload = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
      await Session.findByIdAndUpdate(payload.sessionId, { isValid: false });
    } catch {}
  }
  res.clearCookie('refreshToken', { path: '/api/auth' });
  res.json({ success: true });
};

export const logoutAll = async (req, res) => {
  await Session.updateMany({ userId: req.user._id }, { isValid: false });
  res.clearCookie('refreshToken', { path: '/api/auth' });
  res.json({ success: true });
};

export const me = (req, res) => res.json({ success: true, user: publicUser(req.user) });
