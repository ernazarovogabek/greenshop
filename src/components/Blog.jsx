import React, { useEffect, useState } from "react";

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  
  const fixImageUrl = (url) => {
    if (!url) return "https://placehold.co/300x200/4ade80/white?text=Blog";
    
    
    if (url.includes("github.com") && url.includes("blob/main")) {
      return url.replace("github.com", "raw.githubusercontent.com").replace("/blob/", "/");
    }
    
    
    if (url.includes("raw.githubusercontent.com")) {
      return url;
    }
    
   
    return "https://placehold.co/300x200/4ade80/white?text=Blog";
  };

  useEffect(() => {
   
    fetch("https://69171cada7a34288a27f9293.mockapi.io/apis/bmw")
      .then((res) => res.json())
      .then((data) => {
        
        if (Array.isArray(data) && data.length > 0 && data[0].posts) {
          const blogPosts = data[0].posts.map((post) => ({
            ...post,
            image: fixImageUrl(post.image),
          }));
          setPosts(blogPosts);
        } else {
          
          const blogPosts = (Array.isArray(data) ? data : [])
            .filter(post => post.title && post.excerpt) 
            .map((post) => ({
              ...post,
              image: fixImageUrl(post.image),
            }));
          setPosts(blogPosts);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch blog posts:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2 className="mt-10 text-xl text-center">Loading...</h2>;
  }

  if (posts.length === 0) {
    return <h2 className="mt-10 text-xl text-center">No blog posts available.</h2>;
  }

  return (
    <div className="mt-16">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Our Blog Posts
      </h2>
      <p className="text-center">We are an online plant shop offering a wide range of cheap and trendy plants. </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-5 max-w-7xl mx-auto px-4">
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
          >
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-48 object-cover"
              onError={(e) => {
                e.target.src = "https://placehold.co/300x200/4ade80/white?text=Blog";
              }}
            />
            <div className="p-4">
              <div className="text-sm text-green-600 font-medium mb-2">
                {post.category}
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">
                {post.title}
              </h3>
              <p className="text-gray-600 text-sm mb-3">{post.excerpt}</p>
              <div className="flex justify-between text-xs text-gray-500">
                <span>{post.date}</span>
                <span>{post.readTime}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;
