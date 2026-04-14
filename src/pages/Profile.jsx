import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FaUser, FaEnvelope, FaCalendar, FaShoppingBag, FaClock, FaMapMarkerAlt, FaBell, FaHeart } from 'react-icons/fa';
import { backendUrl } from '../config';

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({});
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    YourOrders: "",
    wishlistItems: 0,
    lastLogin: new Date(),
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchUserData = async () => {
      try {
        const response = await axios.get(`${backendUrl}/api/user/profile`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        
        if (response.data.success) {
          setUser(response.data.user);
          // Simulated stats (you can replace these with real API calls)
          setStats({
            //yourOrders: Math.floor(Math.random() * 10),
            wishlistItems: Math.floor(Math.random() * 15),
            lastLogin: new Date(),
          });
        } else {
          toast.error('Failed to fetch profile data');
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          navigate('/login');
        }
        toast.error(error.response?.data?.message || 'Error fetching profile data');
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [navigate]);

  const StatCard = ({ icon: Icon, title, value, onClick, color }) => (
    <div 
      onClick={onClick}
      className={`${onClick ? 'cursor-pointer' : ''} bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 flex items-center space-x-4`}
    >
      <div className={`p-3 rounded-full ${color} text-white`}>
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <p className="text-gray-500 text-sm">{title}</p>
        <p className="text-lg font-semibold text-gray-800">{value}</p>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Profile Header */}
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-t-lg px-8 py-12 text-white">
          <div className="flex items-center space-x-6">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center">
              <span className="text-4xl font-bold text-indigo-600">
                {user.name?.charAt(0).toUpperCase() || 'U'}
              </span>
            </div>
            <div>
              <h1 className="text-3xl font-bold">{user.name}</h1>
              <p className="text-indigo-100 mt-1">{user.email}</p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 px-4 py-6 -mt-8">
          <StatCard
            icon={FaShoppingBag}
            title="Your Orders"
            value={stats.yourOrders}
            onClick={() => navigate('/orders')}
            color="bg-blue-500"
          />
          <StatCard
            icon={FaHeart}
            title="Wishlist Items"
            value={stats.wishlistItems}
            color="bg-red-500"
          />
          <StatCard
            icon={FaClock}
            title="Last Login"
            value={stats.lastLogin.toLocaleDateString()}
            color="bg-green-500"
          />
          <StatCard
            icon={FaCalendar}
            title="Member Since"
            value={new Date(user.createdAt).toLocaleDateString()}
            color="bg-purple-500"
          />
        </div>

        {/* Detailed Information */}
        <div className="bg-white shadow rounded-lg overflow-hidden mt-6">
          <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900">
              Account Details
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Personal information and preferences
            </p>
          </div>

          <div className="px-4 py-5 sm:p-6">
            <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="flex items-center space-x-4">
                <FaUser className="w-5 h-5 text-gray-400" />
                <div>
                  <dt className="text-sm font-medium text-gray-500">Full Name</dt>
                  <dd className="mt-1 text-sm text-gray-900">{user.name}</dd>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <FaEnvelope className="w-5 h-5 text-gray-400" />
                <div>
                  <dt className="text-sm font-medium text-gray-500">Email</dt>
                  <dd className="mt-1 text-sm text-gray-900">{user.email}</dd>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <FaCalendar className="w-5 h-5 text-gray-400" />
                <div>
                  <dt className="text-sm font-medium text-gray-500">Account Created</dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    {new Date(user.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </dd>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <FaBell className="w-5 h-5 text-gray-400" />
                <div>
                  <dt className="text-sm font-medium text-gray-500">Notifications</dt>
                  <dd className="mt-1 text-sm text-gray-900">Email notifications enabled</dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Quick Actions */}
          <div className="px-4 py-5 sm:px-6 bg-gray-50 border-t border-gray-200">
            <div className="flex justify-between items-center">
              <button
                onClick={() => navigate('/orders')}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                View Orders
              </button>
              <button
                onClick={() => navigate('/')}
                className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
