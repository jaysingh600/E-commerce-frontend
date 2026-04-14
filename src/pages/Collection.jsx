import React, { useContext, useState, useEffect } from "react";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import Title from "../components/Title";
import ProductItem from "../components/ProductItem";
import { ProductGridSkeleton } from "../components/ProductSkeleton";
import { BsFilter, BsGrid3X3Gap, BsStarFill } from "react-icons/bs";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "react-router-dom";

const Collection = () => {
  const { products, search, showSearch } = useContext(ShopContext);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [Category, setCategory] = useState([]);
  const [sortType, setSortType] = useState("relavent");
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // Smooth scroll to top when component mounts
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location]);

  const toggleCategory = (e) => {
    if (Category.includes(e.target.value)) {
      setCategory(Category.filter((item) => item !== e.target.value));
    } else {
      setCategory([...Category, e.target.value]);
    }
  };

  const applyFilter = () => {
    setLoading(true);
    let productsCopy = products.slice();

    if (showSearch) {
      productsCopy = productsCopy.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (Category.length > 0) {
      productsCopy = productsCopy.filter((item) =>
        Category.includes(item.category)
      );
    }

    setFilteredProducts(productsCopy);
    setTimeout(() => setLoading(false), 500);
  };

  const sortProducts = () => {
    setLoading(true);
    let fpCopy = filteredProducts.slice();
    switch (sortType) {
      case "low-high":
        setFilteredProducts(fpCopy.sort((a, b) => a.price - b.price));
        break;
      case "high-low":
        setFilteredProducts(fpCopy.sort((a, b) => b.price - a.price));
        break;
      default:
        applyFilter();
        break;
    }
    setTimeout(() => setLoading(false), 500);
  };

  useEffect(() => {
    sortProducts();
  }, [sortType]);

  useEffect(() => {
    applyFilter();
  }, [Category, search, showSearch, products]);

  useEffect(() => {
    if (products.length > 0) {
      setLoading(false);
    }
  }, [products]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-purple-50 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6 relative">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
              Discover Our Collection
            </span>
          </h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Explore our curated selection of premium products
          </p>
        </motion.div>

        {/* Mobile Filter Toggle */}
        <div className="lg:hidden mb-4">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 bg-white/80 backdrop-blur px-4 py-2 rounded-lg shadow-sm"
          >
            <BsFilter className="w-5 h-5" />
            <span>Filters</span>
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filter Section */}
          <div className={`lg:block ${showFilters ? 'block' : 'hidden'} w-full lg:w-80 flex-shrink-0`}>
            <div className="bg-white/40 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/50 shadow-lg shadow-blue-100/20 sticky top-4">
              {/* Filter Header */}
              <div className="bg-gradient-to-r from-blue-50/50 to-purple-50/50 p-6 border-b border-white/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100/30 rounded-xl">
                      <BsFilter className="w-6 h-6 text-blue-500" />
                    </div>
                    <h2 className="text-xl font-semibold text-gray-700">Filters</h2>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-blue-500 font-medium">{filteredProducts.length}</span>
                    <span className="text-sm text-gray-500">Products</span>
                  </div>
                </div>
              </div>

              {/* Filter Content */}
              <div className="p-6 space-y-8">
                {/* Categories */}
                <div>
                  <h3 className="text-sm font-semibold tracking-wider text-gray-600 mb-4">
                    CATEGORIES
                  </h3>
                  <div className="space-y-3">
                    {["Men", "Women", "Kids", "Accessories & Cosmetics", "Electronics Appliances", "Others"].map((category) => (
                      <label key={category} className="flex items-center gap-3 cursor-pointer group">
                        <input
                          type="checkbox"
                          value={category}
                          checked={Category.includes(category)}
                          onChange={toggleCategory}
                          className="w-5 h-5 rounded-lg accent-purple-500"
                        />
                        <span className="text-gray-600 group-hover:text-gray-900">
                          {category}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            {/* Sort and Results Count */}
            <div className="flex justify-between items-center mb-6">
              <div className="text-sm text-gray-600">
                Showing {filteredProducts.length} items
              </div>
              <select
                value={sortType}
                onChange={(e) => setSortType(e.target.value)}
                className="p-2 bg-white border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="relavent">Relevant</option>
                <option value="low-high">Price: Low to High</option>
                <option value="high-low">Price: High to Low</option>
              </select>
            </div>

            {loading ? (
              <ProductGridSkeleton />
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                <AnimatePresence>
                  {filteredProducts.map((product) => (
                    <motion.div
                      key={product._id}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <ProductItem product={product} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}

            {/* No Products Found */}
            {!loading && filteredProducts.length === 0 && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-12"
              >
                <img src={assets.empty_cart} alt="No products" className="w-32 h-32 mx-auto mb-4 opacity-75" />
                <h3 className="text-lg font-medium text-gray-900">No products found</h3>
                <p className="mt-1 text-gray-500">Try adjusting your filters</p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Collection;
