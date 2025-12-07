import React, { useState } from 'react';
import Logo from '../assets/img/Logo.png';
import { NavLink } from 'react-router-dom';

import Hero from './Hero';
import Cards from '../components/Cards';
import Banner from './Banner';
import Blog from '../components/Blog';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <>
      
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          
          <div className="flex items-center">
            <img src={Logo} alt="Logo" className="h-10 w-auto" />
          </div>

         
          <nav className="hidden md:flex gap-8 items-center">
            <NavLink className={({ isActive }) => (isActive ? "text-green-600 font-semibold" : "text-gray-700")} to="/">Home</NavLink>
            <NavLink className={({ isActive }) => (isActive ? "text-green-600 font-semibold" : "text-gray-700")} to="/shop">Shop</NavLink>
            <NavLink className={({ isActive }) => (isActive ? "text-green-600 font-semibold" : "text-gray-700")} to="/like">Like</NavLink>
            <NavLink className={({ isActive }) => (isActive ? "text-green-600 font-semibold" : "text-gray-700")} to="/blog">Blog</NavLink>
          </nav>


          <div className="hidden md:flex gap-4 items-center">
            <i className="fa-regular fa-heart text-xl cursor-pointer"></i>
            <i className="fa-solid fa-cart-shopping text-xl cursor-pointer"></i>
            <button className='w-32 h-10 rounded-2xl text-white bg-green-400 flex items-center justify-center gap-2'>
              <i className="fa-solid fa-arrow-right-from-bracket"></i> Login
            </button>
          </div>

    
          <div className="md:hidden flex items-center">
            <button onClick={toggleMenu} className="text-gray-700 focus:outline-none">
              <i className="fa-solid fa-bars text-2xl"></i>
            </button>
          </div>
        </div>


        {menuOpen && (
          <div className="md:hidden bg-white shadow-md">
            <nav className="flex flex-col text-center gap-4 p-4">
              <NavLink onClick={toggleMenu} className={({ isActive }) => (isActive ? "text-green-600 font-semibold" : "text-gray-700")} to="/">Home</NavLink>
              <NavLink onClick={toggleMenu} className={({ isActive }) => (isActive ? "text-green-600 font-semibold" : "text-gray-700")} to="/shop">Shop</NavLink>
              <NavLink onClick={toggleMenu} className={({ isActive }) => (isActive ? "text-green-600 font-semibold" : "text-gray-700")} to="/like">Like</NavLink>
              <NavLink onClick={toggleMenu} className={({ isActive }) => (isActive ? "text-green-600 font-semibold" : "text-gray-700")} to="/blog">Blog</NavLink>
              <div className="flex gap-4 mt-4 items-center">
                <i className="fa-regular fa-heart text-xl cursor-pointer"></i>
                <i className="fa-solid fa-cart-shopping text-xl cursor-pointer"></i>
                <button className='w-full h-10 rounded-2xl text-white bg-green-400 flex items-center justify-center gap-2'>
                  <i className="fa-solid fa-arrow-right-from-bracket"></i> Login
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>

      
      <Hero />
      <Cards />
      <Banner />
      <Blog />
    </>
  );
};

export default Header;
