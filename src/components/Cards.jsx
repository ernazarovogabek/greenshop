import React, { useState, useEffect } from 'react';
import BN from '../assets/img/BN.png';

const SkeletonCard = () => (
  <div className="bg-white rounded-lg shadow-md p-4 animate-pulse">
    <div className="bg-gray-300 h-40 w-full rounded"></div>
    <div className="mt-4 space-y-2">
      <div className="bg-gray-300 h-4 w-3/4 rounded"></div>
      <div className="bg-gray-300 h-4 w-1/2 rounded"></div>
      <div className="flex justify-between mt-4">
        <div className="bg-gray-300 h-6 w-16 rounded"></div>
        <div className="bg-gray-300 h-8 w-20 rounded"></div>
      </div>
    </div>
  </div>
);

const SkeletonList = () => (
  <div className="bg-white rounded-lg shadow-md p-4 flex gap-4 animate-pulse">
    <div className="bg-gray-300 h-28 w-28 rounded"></div>
    <div className="flex-1 space-y-2">
      <div className="bg-gray-300 h-4 w-3/4 rounded"></div>
      <div className="bg-gray-300 h-4 w-1/2 rounded"></div>
      <div className="bg-gray-300 h-4 w-2/3 rounded"></div>
      <div className="flex justify-between mt-4">
        <div className="bg-gray-300 h-6 w-16 rounded"></div>
        <div className="bg-gray-300 h-8 w-20 rounded"></div>
      </div>
    </div>
  </div>
);

const Cards = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://69171cada7a34288a27f9293.mockapi.io/apis/bmw');
        const data = await response.json();

        if (Array.isArray(data) && data.length > 0) {
          const firstItem = data[0];
          setProducts(firstItem.products || []);
        } else {
          setProducts(data.products || []);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) stars.push(<span key={`full-${i}`} className="text-yellow-400">★</span>);
    if (hasHalfStar) stars.push(<span key="half" className="text-yellow-400">★</span>);
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) stars.push(<span key={`empty-${i}`} className="text-gray-300">★</span>);

    return stars;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
       
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Our Products</h1>
          <div className="flex space-x-4">
            
          </div>
        </div>

      
        <div className="flex flex-col lg:flex-row gap-8">
          
          <div className="w-full lg:w-[310px] flex-shrink-0">
            <div className="bg-[#FBFBFB] rounded-lg p-4 h-fit">
              <h2 className="font-bold text-lg mb-4">Categories</h2>
              <div className="flex justify-between mb-6">
                <div className="text-[15px] leading-8 space-y-2">
                  <div>HousePlants</div>
                  <div>PotterPlants</div>
                  <div>Seeds</div>
                  <div>Small Plants</div>
                  <div>BigPlants</div>
                  <div>Succulents</div>
                  <div>Terrariums</div>
                  <div>Gardening Accessories</div>
                </div>
                <div className="text-[15px] leading-8 text-right space-y-2 text-gray-600">
                  <div>(33)</div>
                  <div>(12)</div>
                  <div>(65)</div>
                  <div>(39)</div>
                  <div>(23)</div>
                  <div>(17)</div>
                  <div>(19)</div>
                  <div>(13)</div>
                </div>
              </div>

              <h2 className="font-bold text-lg mb-4">Price Range</h2>
              <div className="flex items-center mb-2">
                <div className="w-[15px] h-[15px] bg-[#46A358] rounded-full"></div>
                <div className="w-[160px] h-[3px] bg-[#46A358]"></div>
                <div className="w-[15px] h-[15px] bg-[#46A358] rounded-full"></div>
                <div className="w-[19px] h-[3px] bg-[#46A35833]"></div>
              </div>
              <p className="text-[15px] mb-3">Price: $39 - $1230</p>
              <button className="w-full h-[35px] rounded-md bg-[#46A358] text-white mb-6">
                Filter
              </button>

              <h2 className="font-bold text-lg mb-4">Size</h2>
              <div className="space-y-2">
                <label className="flex items-center cursor-pointer">
                  <input type="radio" name="size" className="mr-2" /> Small (119)
                </label>
                <label className="flex items-center cursor-pointer">
                  <input type="radio" name="size" className="mr-2" /> Medium (86)
                </label>
                <label className="flex items-center cursor-pointer">
                  <input type="radio" name="size" className="mr-2" /> Large (78)
                </label>
              </div>
            </div>

          
            <div className="mt-6 w-full h-[520px] bg-white rounded-lg flex items-center justify-center">
              <img src={BN} alt="Banner" className="max-w-full max-h-full" />
            </div>
          </div>

         
          <div className="flex-1">
            {loading ? (
              viewMode === 'grid' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {Array.from({ length: 6 }).map((_, idx) => (
                    <SkeletonCard key={idx} />
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {Array.from({ length: 6 }).map((_, idx) => (
                    <SkeletonList key={idx} />
                  ))}
                </div>
              )
            ) : products.length === 0 ? (
              <p className="text-center text-gray-500">No products available</p>
            ) : (
              <>
                <p className="text-gray-600 mb-6">{products.length} products found</p>
                {viewMode === 'grid' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.map((product) => (
                      <div
                        key={product.id}
                        className="bg-white rounded-lg shadow-md overflow-hidden relative hover:shadow-lg transition-shadow duration-300"
                      >
                        {product.oldPrice && (
                          <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-medium">
                            {Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}% OFF
                          </div>
                        )}
                        <i className="fa-regular fa-heart absolute top-2 right-2 text-[24px] cursor-pointer"></i>
                        <img
                          src={`${product.image}?raw=true`}
                          alt={product.title}
                          className="w-full h-64 object-cover"
                          onError={(e) => (e.target.src = 'https://placehold.co/300x300/4ade80/white?text=Plant')}
                        />
                        <div className="p-4">
                          <h3 className="font-semibold text-gray-800 mb-2">{product.title}</h3>
                          <div className="flex items-center mb-2">{renderStars(product.rating)}</div>
                          <div className="flex items-center justify-between mt-4">
                            <div>
                              <span className="text-lg font-bold text-green-600">${product.price}</span>
                              {product.oldPrice && (
                                <span className="text-gray-400 line-through ml-2">${product.oldPrice}</span>
                              )}
                            </div>
                            <button className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700 transition-colors duration-300">
                              <i className="fa-solid fa-cart-shopping"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {products.map((product) => (
                      <div
                        key={product.id}
                        className="bg-white shadow-md rounded-lg p-4 flex relative"
                      >
                        {product.oldPrice && (
                          <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-medium">
                            {Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}% OFF
                          </div>
                        )}
                        <img
                          src={`${product.image}?raw=true`}
                          alt={product.title}
                          className="w-28 h-28 rounded object-cover"
                          onError={(e) => (e.target.src = 'https://placehold.co/128x128/4ade80/white?text=Plant')}
                        />
                        <div className="ml-4 flex-1">
                          <h3 className="font-semibold text-gray-800">{product.title}</h3>
                          <p className="text-gray-600 text-sm">{product.description}</p>
                          <div className="flex items-center mt-2">{renderStars(product.rating)}</div>
                          <div className="flex items-center justify-between mt-4">
                            <div>
                              <span className="text-green-600 font-bold">${product.price}</span>
                              {product.oldPrice && (
                                <span className="text-gray-400 line-through ml-2">${product.oldPrice}</span>
                              )}
                            </div>
                            <button className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700 transition-colors duration-300">
                              Add
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cards;