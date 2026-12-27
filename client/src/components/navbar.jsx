import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { MenuIcon, Search, UserIcon, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { user, logout, logoutAll } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const navLinks = [
    ['Home', '/'],
    ['Movies', '/movies'],
    ['Theaters', '/theaters'],
    ['Releases', '/releases'],
  ];

  return (
    <nav className='fixed top-0 left-0 right-0 z-50 h-20 px-6 md:px-16 lg:px-36 flex items-center justify-between bg-gradient-to-b from-black/80 to-transparent'>
      <Link to='/' className='text-[28px] leading-none font-bold tracking-tight relative z-[70]'><span className='text-primary'>B</span>ookNGo</Link>
      <div className={`fixed md:absolute top-0 left-0 md:top-auto md:left-1/2 z-60 h-screen md:h-auto w-full md:w-auto md:-translate-x-1/2 flex flex-col md:flex-row items-center justify-center gap-8 px-10 py-5 bg-black/95 md:bg-white/10 md:backdrop-blur md:border border-white/10 md:rounded-full transition-transform md:transition-none ${open ? 'translate-x-0' : '-translate-x-full md:translate-x-[-50%]'}`}>
        <X className='md:hidden absolute top-6 right-6 cursor-pointer' onClick={() => setOpen(false)} />
        {navLinks.map(([label, path]) => (
          <Link
            key={label}
            to={path}
            onClick={() => setOpen(false)}
            className={`text-sm transition relative after:absolute after:left-0 after:-bottom-2 after:h-0.5 after:bg-primary after:transition-all ${pathname === path || (path === '/movies' && pathname.startsWith('/movies')) ? 'text-primary after:w-full' : 'text-gray-200 hover:text-primary after:w-0 hover:after:w-full'}`}
          >
            {label}
          </Link>
        ))}
      </div>
      <div className='flex items-center gap-5 relative z-[70]'>
        <button onClick={() => navigate('/movies')} aria-label='Search movies' className='hidden md:flex items-center justify-center hover:text-primary transition cursor-pointer'>
          <Search className='w-5 h-5' />
        </button>
        {user ? (
          <div className='relative'>
            <button onClick={() => setProfileOpen(!profileOpen)} className='h-9 w-9 rounded-full bg-primary/20 border border-primary/40 hover:border-primary transition flex items-center justify-center cursor-pointer'>
              <UserIcon className='w-5 h-5' />
            </button>
            {profileOpen && (
              <div className='absolute right-0 mt-3 w-52 rounded-xl border border-white/10 bg-[#111] p-2 shadow-2xl'>
                <button onClick={() => { navigate('/my-booking'); setProfileOpen(false); }} className='block w-full text-left px-3 py-2 hover:bg-white/5 rounded cursor-pointer'>My Bookings</button>
                <button onClick={() => { navigate('/favorite'); setProfileOpen(false); }} className='block w-full text-left px-3 py-2 hover:bg-white/5 rounded cursor-pointer'>Favorites</button>
                {user.role === 'admin' && <button onClick={() => { navigate('/admin'); setProfileOpen(false); }} className='block w-full text-left px-3 py-2 hover:bg-white/5 rounded cursor-pointer'>Admin Dashboard</button>}
                <button onClick={() => { logout(); setProfileOpen(false); }} className='block w-full text-left px-3 py-2 hover:bg-white/5 rounded cursor-pointer'>Logout</button>
                <button onClick={() => { logoutAll(); setProfileOpen(false); }} className='block w-full text-left px-3 py-2 hover:bg-white/5 rounded cursor-pointer'>Logout All Devices</button>
              </div>
            )}
          </div>
        ) : (
          <button onClick={() => navigate('/login')} className='rounded-full bg-primary hover:bg-primary-dull transition px-5 py-2 text-sm font-medium cursor-pointer'>Login</button>
        )}
        <MenuIcon className='md:hidden w-7 h-7 cursor-pointer' onClick={() => setOpen(true)} />
      </div>
    </nav>
  );
};

export default Navbar;
