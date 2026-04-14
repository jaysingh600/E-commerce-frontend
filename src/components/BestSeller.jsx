import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import ProductItem from "./ProductItem";
import { ProductGridSkeleton } from "./ProductSkeleton";
import { BsArrowRight, BsFire } from "react-icons/bs";
import { Link } from "react-router-dom";

const BestSeller = () => {
  const { products } = useContext(ShopContext);
  const [bestSellers, setBestSellers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (products.length > 0) {
      // Filter bestseller products and sort by sales count
      const bestsellerProducts = products.filter(product => product.bestseller);
      const sorted = [...bestsellerProducts].sort((a, b) => (b.salesCount || 0) - (a.salesCount || 0));
      setBestSellers(sorted.slice(0, 10));
      setLoading(false);
    }
  }, [products]);

  return (
    <div className="py-16 bg-gradient-to-br from-white to-orange-50">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          {/* Trending Badge */}
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-600 px-4 py-2 rounded-full mb-6">
            <BsFire className="w-5 h-5" />
            <span className="font-medium">Trending Now</span>
          </div>
          
          {/* Title */}
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Best{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600">
              Sellers
            </span>
          </h2>
          
          {/* Description */}
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover our most popular items loved by customers. These top-rated products 
            have earned their spot through exceptional quality and style.
          </p>
        </div>

        {/* Products Grid */}
        <div className="relative">
          {/* Background Decoration */}
          <div className="absolute inset-0 grid grid-cols-2 -space-x-52 opacity-40 pointer-events-none">
            <div className="blur-[106px] h-56 bg-gradient-to-br from-orange-100 to-yellow-100" />
            <div className="blur-[106px] h-32 bg-gradient-to-r from-red-100 to-orange-100" />
          </div>

          {loading ? (
            <ProductGridSkeleton count={10} />
          ) : (
            <div className="relative grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 gap-y-8">
              {bestSellers.map((product) => (
                <div key={product._id} className="group">
                  <div className="relative transform transition-all duration-300 group-hover:scale-105">
                    <ProductItem product={product} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* View More Button */}
        <div className="text-center mt-16">
          <Link
            to="/collection"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-full 
                     hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl font-medium"
          >
            View All Products
            <BsArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BestSeller;
