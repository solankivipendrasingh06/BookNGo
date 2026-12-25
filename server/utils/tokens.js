import crypto from 'crypto';
import jwt from 'jsonwebtoken';

export const hashToken = (token) => crypto.createHash('sha256').update(token).digest('hex');

export const createAccessToken = (user) => jwt.sign(
  { userId: String(user._id), role: user.role },
  process.env.ACCESS_TOKEN_SECRET,
  { expiresIn: '15m' },
);

export const createRefreshToken = (userId, sessionId) => jwt.sign(
  { userId: String(userId), sessionId: String(sessionId) },
  process.env.REFRESH_TOKEN_SECRET,
  { expiresIn: '7d' },
);
