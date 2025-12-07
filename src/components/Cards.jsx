import React, { useState, useEffect } from 'react';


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
    <div className="min-h-screen bg-gray-50">
      <main className="max-w-7xl mx-auto px-4 py-8">
        {loading ? (
          viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, idx) => <SkeletonCard key={idx} />)}
            </div>
          ) : (
            <div className="space-y-4">
              {Array.from({ length: 6 }).map((_, idx) => <SkeletonList key={idx} />)}
            </div>
          )
        ) : (
          <>
            
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-3xl font-bold text-gray-800">Our Products</h1>
              <div className="text-gray-600">{products.length} products found</div>
            </div>

            
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map(product => (
                  <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden relative hover:shadow-lg transition-shadow duration-300">
                    
                   
                    {product.oldPrice && (
                      <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-medium">
                        {Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}% OFF
                      </div>
                    )}

                    <i className="fa-regular fa-heart absolute top-2 right-2 text-[24px] cursor-pointer"></i>

                    <img 
                      src={`${product.image}?raw=true`} 
                      alt={product.title}
                      className="max-w-[700px] ml-20 h-64 object-cover"
                      onError={(e)=>e.target.src="https://placehold.co/300x300/4ade80/white?text=Plant"}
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
                {products.map(product => (
                  <div key={product.id} className="bg-white shadow-md rounded-lg p-4 flex relative">
                    {product.oldPrice && (
                      <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-medium">
                        {Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}% OFF
                      </div>
                    )}
                    <img 
                      src={`${product.image}?raw=true`} 
                      alt={product.title}
                      className="w-28 h-28 rounded object-cover"
                      onError={(e)=>e.target.src="https://placehold.co/128x128/4ade80/white?text=Plant"}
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
      </main>
    </div>
  );
};

export default Cards;
