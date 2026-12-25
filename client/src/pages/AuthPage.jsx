import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const AuthPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { login, register } = useAuth();
  const isRegister = location.pathname === '/register';
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [busy, setBusy] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    try {
      if (isRegister) await register(form.name, form.email, form.password);
      else await login(form.email, form.password);
      toast.success(isRegister ? 'Account created' : 'Welcome back');
      navigate('/');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Authentication failed');
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className='min-h-screen flex items-center justify-center px-6 pt-20'>
      <form onSubmit={submit} className='w-full max-w-md rounded-2xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur'>
        <h1 className='text-3xl font-semibold mb-2'>{isRegister ? 'Create account' : 'Login'}</h1>
        <p className='text-gray-400 mb-6'>Continue to BookNGo</p>
        {isRegister && (
          <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder='Full name' className='mb-3 w-full rounded-lg border border-white/10 bg-black/30 px-4 py-3 outline-none focus:border-primary' />
        )}
        <input required type='email' value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder='Email address' className='mb-3 w-full rounded-lg border border-white/10 bg-black/30 px-4 py-3 outline-none focus:border-primary' />
        <input required type='password' value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder='Password' className='mb-5 w-full rounded-lg border border-white/10 bg-black/30 px-4 py-3 outline-none focus:border-primary' />
        <button disabled={busy} className='w-full rounded-lg bg-primary py-3 font-medium hover:bg-primary-dull disabled:opacity-60'>
          {busy ? 'Please wait...' : isRegister ? 'Create account' : 'Login'}
        </button>
        <button type='button' onClick={() => navigate(isRegister ? '/login' : '/register')} className='mt-4 w-full text-sm text-gray-300'>
          {isRegister ? 'Already have an account? Login' : 'New here? Create an account'}
        </button>
      </form>
    </main>
  );
};

export default AuthPage;
