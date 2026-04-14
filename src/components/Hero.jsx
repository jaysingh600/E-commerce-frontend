import React, { useState, useEffect } from "react";
import { assets } from "../assets/assets";
import { Link, useNavigate } from "react-router-dom";
import { BsStarFill, BsTruck } from "react-icons/bs";
import { RiSecurePaymentLine } from "react-icons/ri";
import { BiSupport } from "react-icons/bi";
import { MdHighQuality } from "react-icons/md";

const Hero = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const navigate = useNavigate();

  const images = [
    assets.hero_img1,
    assets.hero_img2,
    assets.hero_img3,
    assets.hero_img4,
    assets.hero_img5,
    assets.hero_img6,
  ];

  const features = [
    { icon: <BsTruck className="w-5 h-5" />, title: "Free Shipping", desc: "On orders over $30" },
    { icon: <RiSecurePaymentLine className="w-5 h-5" />, title: "100% Secure", desc: "Payments" },
    { icon: <BiSupport className="w-5 h-5" />, title: "24/7 Support", desc: "Dedicated support" },
    { icon: <MdHighQuality className="w-5 h-5" />, title: "High Quality", desc: "Premium products" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleCategoryClick = (category) => {
    if (category === "bestseller") {
      scrollToSection("bestseller-section");
    } else if (category === "latest") {
      scrollToSection("latest-collection");
    } else {
      navigate("/collection");
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left Content */}
          <div className="space-y-6 z-10">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-600 px-4 py-2 rounded-full">
              <BsStarFill className="w-4 h-4" />
              <span className="font-medium">Premium Fashion Store</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                Discover Your
                <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
                  Perfect Style
                </span>
              </h1>
              <p className="text-gray-600 text-lg max-w-xl">
                Explore our curated collection of premium fashion items. From casual wear 
                to luxury pieces, find your signature look today.
              </p>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { value: "50k+", label: "Happy Customers" },
                { value: "10k+", label: "Premium Products" },
                { value: "4.9", label: "Customer Rating" },
              ].map((stat, idx) => (
                <div key={idx} className="text-center p-3 rounded-xl bg-white shadow-md">
                  <div className="text-xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-xs text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Quick Links */}
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => handleCategoryClick("latest")}
                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full hover:scale-105 transition-transform duration-300"
              >
                Shop Now
              </button>
              <button
                onClick={() => handleCategoryClick("collection")}
                className="px-6 py-3 border-2 border-gray-900 text-gray-900 rounded-full hover:bg-gray-900 hover:text-white transition-colors duration-300"
              >
                Collections
              </button>
              <button
                onClick={() => handleCategoryClick("bestseller")}
                className="px-6 py-3 bg-purple-100 text-purple-600 rounded-full hover:bg-purple-200 transition-colors duration-300"
              >
                Best Sellers
              </button>
              <button
                onClick={() => handleCategoryClick("collection")}
                className="px-6 py-3 bg-pink-100 text-pink-600 rounded-full hover:bg-pink-200 transition-colors duration-300"
              >
                New Arrivals
              </button>
            </div>
          </div>

          {/* Right Content - Image Showcase */}
          <div className="relative h-[400px] rounded-3xl overflow-hidden shadow-2xl">
            {images.map((img, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-all duration-700 transform ${
                  currentImage === index
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-110"
                }`}
              >
                <img
                  src={img}
                  alt={`Fashion ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
            {/* Image Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            
            {/* Image Navigation */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImage(idx)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    currentImage === idx
                      ? "w-6 bg-white"
                      : "bg-white/50 hover:bg-white/75"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Features Bar */}
        <div className="mt-8 bg-white rounded-2xl shadow-lg">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className={`flex items-center gap-3 p-4 ${
                  idx < features.length - 1 ? 'border-r border-gray-100' : ''
                }`}
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center">
                  {feature.icon}
                </div>
                <div>
                  <div className="font-medium text-gray-900">{feature.title}</div>
                  <div className="text-sm text-gray-600">{feature.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
