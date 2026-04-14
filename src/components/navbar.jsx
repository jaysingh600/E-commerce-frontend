import React, { useState, useContext, useEffect } from "react";
import { assets } from "../assets/assets";
import { NavLink, useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

const Navbar = () => {
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const {showSearch, setShowSearch, getCartCount, token, setToken, setCartItems} = useContext(ShopContext);

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken('');
    setCartItems({}); 
    navigate('/login');
  }

  // Function to get initials from email
  const getInitials = () => {
    try {
      const userStr = localStorage.getItem('user');
      if (!userStr) return 'U';
      
      const user = JSON.parse(userStr);
      if (!user || !user.name) return 'U';
      
      return user.name
        .split(' ')
        .map(n => n[0])
        .join('')
        .toUpperCase()
        .substring(0, 2);
    } catch (error) {
      console.error('Error getting user initials:', error);
      return 'U';
    }
  }

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.profile-dropdown')) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="flex items-center justify-between py-5 font-medium">
      <NavLink to="/">
        <img
          src={assets.logo}
          alt="logo"
          className="w-20 h-14 sm:w-30 sm:h-20"
        />
      </NavLink>

      <ul className="hidden sm:flex gap-5 text-sm text-gray-700">
        <NavLink to="/" className={({isActive}) => isActive ? "text-black underline" : ""}>
          <p className="text-lg">Home</p>
          <hr className="w-full border-none h-[1.5px] bg-gray-700 hidden" />
        </NavLink>
        <NavLink to="/collection" className={({isActive}) => isActive ? "text-black underline" : ""}>
          <p className="text-lg">Collection</p>
          <hr className="w-full border-none h-[1.5px] bg-gray-700 hidden" />
        </NavLink>
        <NavLink to="/contact" className={({isActive}) => isActive ? "text-black underline" : ""}>
          <p className="text-lg">Contact</p>
          <hr className="w-full border-none h-[1.5px] bg-gray-700 hidden" />
        </NavLink>
        <NavLink to="/about" className={({isActive}) => isActive ? "text-black underline" : ""}>
          <p className="text-lg">About</p>
          <hr className="w-full border-none h-[1.5px] bg-gray-700 hidden" />
        </NavLink>
      </ul>

      <div className="flex gap-6 items-center">
        <Link to="/collection">
          <div className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors duration-200">
            <img 
              src={assets.search_icon}
              alt="search"
              className="w-5 sm:w-6 cursor-pointer hover:scale-110 transition-transform duration-200"
              title='Search'
              onClick={() => setShowSearch(true)}
            />
          </div>
        </Link>
        <div className="relative profile-dropdown">
          {token ? (
            <div className="relative">
              <div 
                className="w-9 h-9 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 p-[2px] cursor-pointer hover:scale-110 transition-transform duration-200"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              >
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                  <span className="text-base font-semibold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    {getInitials()}
                  </span>
                </div>
              </div>

              {/* Dropdown Menu */}
              <div className={`absolute right-0 mt-2 w-56 transition-all duration-200 transform z-50 ${
                isDropdownOpen 
                  ? 'opacity-100 visible translate-y-0' 
                  : 'opacity-0 invisible translate-y-1'
              }`}>
                {/* Menu Container */}
                <div className="relative bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
                  {/* Dropdown Arrow */}
                  <div className="absolute right-3 -top-2 w-4 h-4 bg-white rotate-45 border-t border-l border-gray-200"></div>

                  {/* User Info Section */}
                  <div className="px-4 py-3 bg-gradient-to-r from-purple-50 to-pink-50">
                    <p className="text-sm font-medium text-gray-900">Welcome!</p>
                    <p className="text-xs text-gray-500">Manage your account</p>
                  </div>

                  {/* Menu Items */}
                  <div className="p-2">
                    <Link 
                      to="/profile" 
                      className="flex items-center gap-3 px-3 py-2.5 text-sm text-gray-600 hover:text-gray-900 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 rounded-lg transition-colors duration-200 group"
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0 group-hover:bg-purple-200 transition-colors duration-200">
                        <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium">My Profile</p>
                        <p className="text-xs text-gray-500">View and edit profile</p>
                      </div>
                    </Link>

                    <Link 
                      to="/orders" 
                      className="flex items-center gap-3 px-3 py-2.5 text-sm text-gray-600 hover:text-gray-900 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 rounded-lg transition-colors duration-200 group"
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      <div className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center flex-shrink-0 group-hover:bg-pink-200 transition-colors duration-200">
                        <svg className="w-4 h-4 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium">My Orders</p>
                        <p className="text-xs text-gray-500">Track your orders</p>
                      </div>
                    </Link>

                    <hr className="my-2 border-gray-100" />

                    <button 
                      onClick={() => {
                        setIsDropdownOpen(false);
                        logout();
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-gray-600 hover:text-gray-900 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 rounded-lg transition-colors duration-200 group"
                    >
                      <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 group-hover:bg-gray-200 transition-colors duration-200">
                        <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium">Logout</p>
                        <p className="text-xs text-gray-500">Sign out of your account</p>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div 
              className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors duration-200 cursor-pointer"
              onClick={() => navigate("/login")}
              title="Profile"
            >
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
          )}
        </div>

        <Link to="/cart" className="relative">
          <div className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors duration-200">
            <img
              src={assets.cart_icon}
              alt="cart"
              className="w-5 sm:w-6 cursor-pointer hover:scale-110 transition-transform duration-200"
              title="Cart"
            />
            <div className="absolute -top-1 -right-1 min-w-[20px] h-5 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs flex items-center justify-center px-1 font-medium transform hover:scale-110 transition-transform duration-200">
              {getCartCount()}
            </div>
          </div>
        </Link>
        <img
          onClick={() => setVisible(true)}
          src={assets.menu_icon}
          alt="menu"
          className="w-5 sm:w-6 cursor-pointer sm:hidden"
        />
      </div>
      {/* Mobile Menu */}
      <div className={`${visible ? 'visible opacity-100' : 'invisible opacity-0'} lg:hidden fixed inset-0 bg-black/50 z-50`} onClick={() => setVisible(false)}>
        <div className={`absolute right-0 top-0 h-screen w-[250px] bg-white transition-transform duration-300 ${visible ? 'translate-x-0' : 'translate-x-full'}`} onClick={(e) => e.stopPropagation()}>
          <div className="p-4 border-b">
            <h2 className="text-xl font-semibold">Menu</h2>
          </div>
          
          <nav className="p-4">
            <ul className="space-y-4">
              <li>
                <NavLink to="/" className="block py-2 hover:text-purple-600 transition-colors" onClick={() => setVisible(false)}>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/collection" className="block py-2 hover:text-purple-600 transition-colors" onClick={() => setVisible(false)}>
                  Collection
                </NavLink>
              </li>
              <li>
                <NavLink to="/orders" className="block py-2 hover:text-purple-600 transition-colors" onClick={() => setVisible(false)}>
                  Orders
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" className="block py-2 hover:text-purple-600 transition-colors" onClick={() => setVisible(false)}>
                  About Us
                </NavLink>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
