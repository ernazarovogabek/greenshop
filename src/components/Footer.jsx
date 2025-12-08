import React, { useState } from 'react';
import { Facebook, Instagram, Twitter, Linkedin, Youtube } from 'lucide-react';
import DH from '../assets/img/DH.png';
import GR from '../assets/img/GR.png';
import Logo from '../assets/img/Logo.png';
import IM from '../assets/img/IM.png';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you for subscribing with ${email}!`);
    setEmail('');
  };

  return (
    <div className="bg-gray-50">
     
      <div className="max-w-7xl mx-auto px-4 py-2">
       
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center justify-center mb-4">
              <img src={DH} alt="Service Icon" className="max-w-full h-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Garden Care</h3>
            <p className="text-gray-600 text-sm">We are an online plant shop offering a wide range of cheap and trendy plants.</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center justify-center mb-4">
              <img src={DH} alt="Service Icon" className="max-w-full h-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Plant Renovation</h3>
            <p className="text-gray-600 text-sm">We are an online plant shop offering a wide range of cheap and trendy plants.</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center justify-center mb-4">
              <img src={GR} alt="Service Icon" className="max-w-full h-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Watering Graden</h3>
            <p className="text-gray-600 text-sm">We are an online plant shop offering a wide range of cheap and trendy plants.</p>
          </div>

          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Would you like to join newsletters?</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="enter your email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
                  required
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors duration-300 font-medium text-sm whitespace-nowrap"
                >
                  Join
                </button>
              </div>
              <p className="text-xs text-gray-600">
                We usually post offers and challenges in newsletter. We're your online houseplant destination.
              </p>
            </form>
          </div>
        </div>
      </div>

      
      <footer className="bg-green-50 mt-12 border-t border-green-200">
        <div className="max-w-7xl mx-auto px-4 py-8">
          
          <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-6">
            <div className="flex items-center">
              <img src={Logo} alt="GreenShop Logo" className="h-8" />
            </div>
            <div className="flex flex-wrap justify-center md:justify-start gap-6 text-sm text-gray-700">
              <div className="flex items-center gap-2 text-center md:text-left">
                <i className="fa-solid fa-location-dot"></i>
                <span className="whitespace-nowrap">70 West Buckingham Ave.</span>
                <span className="hidden md:inline">Farmingdale, NY 11735</span>
              </div>
              <div className="flex items-center gap-2">
                <i className="fa-regular fa-envelope"></i>
                <span>contact@greenshop.com</span>
              </div>
              <div className="flex items-center gap-2">
                <i className="fa-solid fa-phone"></i>
                <span>+88 01911 717 490</span>
              </div>
            </div>
          </div>

          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
           
            <div>
              <h4 className="font-semibold text-gray-800 mb-4 text-center sm:text-left">My Account</h4>
              <ul className="space-y-2 text-gray-600 text-center sm:text-left">
                <li><a href="#" className="hover:text-green-600 transition-colors duration-300">My Account</a></li>
                <li><a href="#" className="hover:text-green-600 transition-colors duration-300">Our stores</a></li>
                <li><a href="#" className="hover:text-green-600 transition-colors duration-300">Contact us</a></li>
                <li><a href="#" className="hover:text-green-600 transition-colors duration-300">Career</a></li>
                <li><a href="#" className="hover:text-green-600 transition-colors duration-300">Specials</a></li>
              </ul>
            </div>

           
            <div>
              <h4 className="font-semibold text-gray-800 mb-4 text-center sm:text-left">Help & Guide</h4>
              <ul className="space-y-2 text-gray-600 text-center sm:text-left">
                <li><a href="#" className="hover:text-green-600 transition-colors duration-300">Help Center</a></li>
                <li><a href="#" className="hover:text-green-600 transition-colors duration-300">How to Buy</a></li>
                <li><a href="#" className="hover:text-green-600 transition-colors duration-300">Shipping & Delivery</a></li>
                <li><a href="#" className="hover:text-green-600 transition-colors duration-300">Product Policy</a></li>
                <li><a href="#" className="hover:text-green-600 transition-colors duration-300">How to Return</a></li>
              </ul>
            </div>

           
            <div>
              <h4 className="font-semibold text-gray-800 mb-4 text-center sm:text-left">Categories</h4>
              <ul className="space-y-2 text-gray-600 text-center sm:text-left">
                <li><a href="#" className="hover:text-green-600 transition-colors duration-300">House Plants</a></li>
                <li><a href="#" className="hover:text-green-600 transition-colors duration-300">Potter Plants</a></li>
                <li><a href="#" className="hover:text-green-600 transition-colors duration-300">Seeds</a></li>
                <li><a href="#" className="hover:text-green-600 transition-colors duration-300">Small Plants</a></li>
                <li><a href="#" className="hover:text-green-600 transition-colors duration-300">Accessories</a></li>
              </ul>
            </div>

            
            <div>
              <h4 className="font-semibold text-gray-800 mb-4 text-center sm:text-left">Social Media</h4>
              <div className="flex justify-center sm:justify-start space-x-4 mb-6">
                <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors duration-300"><Facebook className="w-6 h-6" /></a>
                <a href="#" className="text-gray-600 hover:text-pink-600 transition-colors duration-300"><Instagram className="w-6 h-6" /></a>
                <a href="#" className="text-gray-600 hover:text-blue-400 transition-colors duration-300"><Twitter className="w-6 h-6" /></a>
                <a href="#" className="text-gray-600 hover:text-blue-700 transition-colors duration-300"><Linkedin className="w-6 h-6" /></a>
                <a href="#" className="text-gray-600 hover:text-red-600 transition-colors duration-300"><Youtube className="w-6 h-6" /></a>
              </div>
              <h4 className="font-semibold text-gray-800 mb-4 text-center sm:text-left">We accept</h4>
              <div className="flex justify-center sm:justify-start">
                <img src={IM} alt="Payment Methods" className="max-w-full h-auto" />
              </div>
            </div>
          </div>

         
          <div className="mt-8 pt-4 border-t border-green-200 text-center text-sm text-gray-600">
            © 2021 GreenShop. All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
