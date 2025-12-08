import React, { useState } from "react";
import IS from "../assets/img/IS.png";
import GU from '../assets/img/GU.png'
import DA from '../assets/img/DA.png'
import Cards from "./Cards";
import Banner from "./Banner";
import Blog from "./Blog";

const Hero = () => {
  const [current, setCurrent] = useState(0);

  return (

    <>
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="bg-gray-100 rounded-lg shadow-md overflow-hidden">

       
        {current === 0 && (
          <div className="flex flex-col md:flex-row items-center transition-all duration-500">
            <div className="md:w-1/2 p-6">
              <h1 className="text-xs font-semibold text-gray-500 mb-2">WELCOME TO GREENSHOP</h1>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                LET'S MAKE A <span className="text-green-600">BETTER PLANET</span>
              </h2>
              <p className="text-gray-600 mb-6">
                We are an online plant shop offering a wide range of cheap and trendy plants. Create your Urban Jungle today!
              </p>
              <button className="bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700">SHOP NOW</button>
            </div>
            <div className="md:w-1/2 p-6 flex justify-center">
              <img src={IS} alt="Plant" className="w-full h-auto max-w-[430px]" />
            </div>
          </div>
        )}

        
        {current === 1 && (
          <div className="flex flex-col md:flex-row items-center transition-all duration-500">
            <div className="md:w-1/2 p-6">
              <h1 className="text-xs font-semibold text-gray-500 mb-2">WELCOME TO GREENSHOP</h1>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                DISCOVER THE <span className="text-green-600">BEST PLANTS</span>
              </h2>
              <p className="text-gray-600 mb-6">
                Find beautiful indoor and outdoor plants for your home. Healthy and delivered fast.
              </p>
              <button className="bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700">SHOP NOW</button>
            </div>
            <div className="md:w-1/2 p-6 flex justify-center">
              <img src={GU} alt="Plant" className="w-full h-auto max-w-[430px]" />
            </div>
          </div>
        )}

        
        {current === 2 && (
          <div className="flex flex-col md:flex-row items-center transition-all duration-500">
            <div className="md:w-1/2 p-6">
              <h1 className="text-xs font-semibold text-gray-500 mb-2">WELCOME TO GREENSHOP</h1>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                MAKE YOUR HOME <span className="text-green-600">GREENER</span>
              </h2>
              <p className="text-gray-600 mb-6">
                Choose from trending plants and make your home calm, fresh and green.
              </p>
              <button className="bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700">SHOP NOW</button>
            </div>
            <div className="md:w-1/2 p-6 flex justify-center">
              <img src={DA} alt="Plant" className="w-full h-auto max-w-[430px]" />
            </div>
          </div>
        )}

       
        <div className="flex justify-center mt-4 space-x-2 pb-4">
          <button
            onClick={() => setCurrent(0)}
            className={`w-3 h-3 rounded-full ${current === 0 ? "bg-green-600 scale-110" : "bg-green-300"}`}
          ></button>

          <button
            onClick={() => setCurrent(1)}
            className={`w-3 h-3 rounded-full ${current === 1 ? "bg-green-600 scale-110" : "bg-green-300"}`}
          ></button>

          <button
            onClick={() => setCurrent(2)}
            className={`w-3 h-3 rounded-full ${current === 2 ? "bg-green-600 scale-110" : "bg-green-300"}`}
          ></button>
        </div>

      </div>
    </div>


    <Cards/>
    <Banner/>
    <Blog/>



    </>
  );
};

export default Hero;
