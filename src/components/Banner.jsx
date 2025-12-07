import React from 'react';
import GU from '../assets/img/GU.png'
import DA from '../assets/img/DA.png'

const Banner = () => {
return ( <div className="max-w-7xl mx-auto px-4 py-8">



  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

    
    <div className="bg-white rounded-lg shadow-md overflow-hidden border border-blue-300">
      <div className="flex flex-col md:flex-row items-center">
        
        
        <div className="md:w-1/2 p-6">
          <img
            src={GU}
            alt="Summer Cactus"
            className="w-full h-auto max-w-[300px] mx-auto"
          />
        </div>

        <div className="md:w-1/2 p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            SUMMER CACTUS & SUCCULENTS
          </h2>
          <p className="text-gray-600 mb-6">
            We are an online plant shop offering a wide range of cheap and trendy plants
          </p>
          <button className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition">
            Find More →
          </button>
        </div>

      </div>
    </div>

    






<div className="bg-white rounded-lg shadow-md overflow-hidden border border-blue-300">
  <div className="flex flex-col md:flex-row items-center">



<div className="md:w-1/2 p-6 order-1 md:order-1">
  <img
    src={DA}
    alt="Styling Trends"
    className="w-full h-auto max-w-[300px] mx-auto"
  />
</div>


<div className="md:w-1/2 p-6 order-2 md:order-2">
  <h2 className="text-xl font-bold text-gray-800 mb-4">
    STYLING TRENDS & MUCH MORE
  </h2>
  <p className="text-gray-600 mb-6">
    We are an online plant shop offering a wide range of cheap and trendy plants
  </p>
  <button className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition">
    Find More →
  </button>
</div>


  </div>
</div>






  </div>

</div>


);
};

export default Banner;
