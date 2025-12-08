


import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const Blogpage = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);

  useEffect(() => {
    fetch("https://69171cada7a34288a27f9293.mockapi.io/apis/bmw")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data[0]?.posts) {
          const found = data[0].posts.find((p) => String(p.id) === id);
          setPost(found);
        }
      })
      .catch((err) => {
        console.error("Error fetching blog post:", err);
      });
  }, [id]);

  if (!post) return <h2 className="text-center mt-10 text-xl">Loading...</h2>;

  const fixImageUrl = (url) => {
    if (!url) return "https://placehold.co/800x400/4ade80/white?text=Blog+Image";
    if (url.includes("github.com") && url.includes("blob/main")) {
      return url.replace("github.com", "raw.githubusercontent.com").replace("/blob/", "/");
    }
    if (url.includes("raw.githubusercontent.com")) {
      return url;
    }
    return "https://placehold.co/800x400/4ade80/white?text=Blog+Image";
  };

  const mainImageUrl = fixImageUrl(post.image);
  const galleryImages = post.gallery
    ? post.gallery.slice(0, 4).map(fixImageUrl)
    : [];

  return (
    <div className="max-w-5xl mx-auto mt-10 px-4">
      <Link to="/blog" className="text-green-600 underline mb-4 inline-block">
        ← Back to Blog
      </Link>

      
      <div
        className="relative cursor-pointer group"
        onClick={() => setIsGalleryOpen(!isGalleryOpen)}
      >
        <img
          src={mainImageUrl}
          alt={post.title}
          className="w-full h-auto rounded-lg mb-6"
          onError={(e) => {
            e.target.src = "https://placehold.co/800x400/4ade80/white?text=Blog+Image";
          }}
        />
        <div className="absolute inset-0  bg-opacity-0 group-hover:bg-opacity-10 rounded-lg transition-all duration-300 flex items-center justify-center">
          {isGalleryOpen ? (
            <span className="text-white font-medium"></span>
          ) : (
            <span className="text-white font-medium opacity-0 group-hover:opacity-100 transition-opacity">
              
            </span>
          )}
        </div>
      </div>

     
      {isGalleryOpen && galleryImages.length > 0 && (
        <div className="flex flex-col md:flex-row gap-4 mb-6">
         
          <div className="md:w-1/4 flex flex-col gap-2">
            {galleryImages.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`${post.title} - ${idx}`}
                className="w-full h-32 object-cover rounded border"
                onError={(e) => {
                  e.target.src = "https://placehold.co/150x150/4ade80/white?text=Extra";
                }}
              />
            ))}
          </div>

        
          <div className="md:w-3/4">
            <img
              src={mainImageUrl}
              alt={post.title}
              className="w-full h-80 object-cover rounded-lg"
              onError={(e) => {
                e.target.src = "https://placehold.co/600x400/4ade80/white?text=Main+Image";
              }}
            />
          </div>
        </div>
      )}

      <h1 className="text-3xl font-bold mb-4">{post.title}</h1>

      <div className="text-gray-500 mb-6">
        {post.category} • {post.date} • {post.readTime}
      </div>

      <p className="text-lg leading-7 text-gray-700">
        {post.fullContent || post.excerpt || "Full article content goes here..."}
      </p>
    </div>
  );
};

export default Blogpage;



























