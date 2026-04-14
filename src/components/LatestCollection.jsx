import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";
import ProductItem from "./ProductItem";
import { Link } from "react-router-dom";
import { ProductGridSkeleton } from "./ProductSkeleton";
import { BsArrowRight } from "react-icons/bs";
import { MdNewReleases } from "react-icons/md";

const LatestCollection = () => {
  const { products } = useContext(ShopContext);
  const [latestProducts, setLatestProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (products.length > 0) {
      // Sort products by date and get latest 15
      const sorted = [...products].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setLatestProducts(sorted.slice(0, 15));
      setLoading(false);
    }
  }, [products]);

  return (
    <div className="py-16 bg-gradient-to-br from-purple-50 to-white">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          {/* New Badge */}
          <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-600 px-4 py-2 rounded-full mb-6">
            <MdNewReleases className="w-5 h-5" />
            <span className="font-medium">New Arrivals</span>
          </div>
          
          {/* Title */}
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Latest{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
              Collections
            </span>
          </h2>
          
          {/* Description */}
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Explore our newest arrivals in electronics, beauty, and fashion. From
            cutting-edge stylish outfits to trendsetting accessories, elevate your style today!
          </p>
        </div>

        {/* Products Grid with Enhanced Styling */}
        <div className="relative">
          {/* Background Decoration */}
          <div className="absolute inset-0 grid grid-cols-2 -space-x-52 opacity-40 pointer-events-none">
            <div className="blur-[106px] h-56 bg-gradient-to-br from-purple-100 to-cyan-100" />
            <div className="blur-[106px] h-32 bg-gradient-to-r from-pink-100 to-yellow-100" />
          </div>

          {loading ? (
            <ProductGridSkeleton count={15} />
          ) : (
            <div className="relative grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 gap-y-8">
              {latestProducts.map((product) => (
                <div key={product._id} className="group">
                  <div className="relative transform transition-all duration-300 group-hover:scale-105">
                    <ProductItem product={product} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Enhanced View More Button */}
        <div className="text-center mt-16">
          <Link
            to="/collection"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full 
                     hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl font-medium"
          >
            View All Collections
            <BsArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LatestCollection;
