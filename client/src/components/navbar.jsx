import React, { use, useState } from 'react';
import { MenuIcon, Search, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { assets } from '../assets/assets.js';
import Button from './button';
import {useClerk,UserButton,useUser} from '@clerk/clerk-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const{user} = useUser();
  const {OpenSignIn} = useClerk();

  const navigate= useNavigate();

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-16 lg:px-36 py-5 bg-black/80 backdrop-blur">

      <Link to="/" className="max-md:flex-1">
        <img src={assets.logo} alt="logo" className="w-36 h-auto" />
      </Link>

      <div className={`absolute top-0 left-0 z-50 flex flex-col md:flex-row items-center justify-center gap-8 px-8 py-3 h-screen md:h-auto md:rounded-full backdrop-blur bg-black/70 md:bg-white/10 md:border border-gray-300/20 overflow-hidden transition-all duration-300 ${isOpen ? 'w-full' : 'w-0'}`}>

        <X
          className="md:hidden absolute top-6 right-6 w-6 h-6 cursor-pointer"
          onClick={() => setIsOpen(false)}
        />

        <Link onClick={() => { scrollTo(0, 0); setIsOpen(false); }} to="/">Home</Link>
        <Link onClick={() => { scrollTo(0, 0); setIsOpen(false); }} to="/favorite">Favorite</Link>
        <Link onClick={() => { scrollTo(0, 0); setIsOpen(false); }} to="/movies">Movies</Link>
        <Link onClick={() => { scrollTo(0, 0); setIsOpen(false); }} to="/theaters">Theaters</Link>
        <Link onClick={() => { scrollTo(0, 0); setIsOpen(false); }} to="/">Releases</Link>
      </div>

      <div className="flex items-center gap-8">
        <Search className="max-md:hidden w-6 h-6 cursor-pointer" />
        {
          !user ? (
            <Button onClick={OpenSignIn} className="px-4 py-2 bg-primary hover:bg-primary-dull transition-all font-medium cursor-pointer">
          Login
            </Button>
          ) : (
            <UserButton> 
              <UserButton.MenuItems>
                <UserButton.Action label="My Bookings" labelIcons={<TicketPlus width={15}/>} onclick={() => navigate('/myBookings')}/>
              </UserButton.MenuItems>
            </UserButton>
          )
        }
        
      </div>

      <MenuIcon
        className="md:hidden w-8 h-8 cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      />
    </div>
  );
};

export default Navbar;
