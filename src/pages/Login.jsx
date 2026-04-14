import React, { useState } from 'react'
import { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios';
import { toast } from 'react-toastify';

const Login = () => {
  const [currentState, setCurrentState] = useState('Login');
  const { setToken, backendUrl } = useContext(ShopContext);
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (currentState === 'Sign Up') {
        const response = await axios.post(`${backendUrl}/api/user/register`, {name, email, password});
        if(response.data.success) {
          const { token: newToken, user } = response.data;
          // Store minimal user data
          const userData = {
            _id: user._id,
            name: user.name,
            email: user.email
          };
          
          // First store data
          localStorage.setItem('token', newToken);
          localStorage.setItem('user', JSON.stringify(userData));
          
          // Then update context
          setToken(newToken);
          toast.success('Registration successful!',{
            autoClose: 1000
          });
          navigate('/');
        } else {
          toast.error(response.data.message);
        }
      } else {
        //console.log('Attempting login with:', { email });
        const response = await axios.post(`${backendUrl}/api/user/login`, {email, password});
        if(response.data.success) {
          const { token: newToken, user } = response.data;
          //console.log('Login successful:', { user });
          
          // Store minimal user data
          const userData = {
            _id: user._id,
            name: user.name,
            email: user.email
          };
          
          // First store data
          localStorage.setItem('token', newToken);
          localStorage.setItem('user', JSON.stringify(userData));
          
          // Then update context
          setToken(newToken);
          toast.success('Login successful!',{
            autoClose: 1000
          });
          navigate('/');
        } else {
          toast.error(response.data.message);
        }
      }
    } catch (error) {
      console.error('Auth error:', error);
      console.error('Auth error:', error);
      toast.error(error.response?.data?.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-gradient-to-br from-purple-50 to-pink-50 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-sm">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="px-6 py-6 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-center">
            <h2 className="text-2xl font-bold">
              {currentState === 'Login' ? 'Welcome Back!' : 'Join Us'}
            </h2>
            <p className="mt-1 text-sm text-purple-100">
              {currentState === 'Login' 
                ? 'Sign in to your account to continue'
                : 'Create an account to get started'
              }
            </p>
          </div>

          {/* Form */}
          <div className="p-6">
            <form onSubmit={onSubmit} className="space-y-4">
              {currentState === 'Sign Up' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-shadow duration-200"
                      placeholder="Enter your name"
                      required
                      disabled={loading}
                    />
                  </div>
                </div>
              )}
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-shadow duration-200"
                    placeholder="Enter your email"
                    required
                    disabled={loading}
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <div className="relative">
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-shadow duration-200"
                    placeholder="Enter your password"
                    required
                    disabled={loading}
                  />
                </div>
              </div>
              
              <button
                type="submit"
                disabled={loading}
                className={`w-full py-2 px-4 rounded-lg text-white text-sm font-semibold bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transform transition-transform duration-200 ${
                  loading ? 'opacity-50 cursor-not-allowed' : 'hover:scale-[1.02]'
                }`}
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing...
                  </div>
                ) : currentState}
              </button>
            </form>
            
            <div className="mt-6 pt-4 border-t border-gray-100">
              <div className="text-center">
                <p className="text-gray-500 text-sm mb-2">
                  {currentState === 'Login' ? "New to our store?" : "Already have an account?"}
                </p>
                <button
                  onClick={() => setCurrentState(currentState === 'Login' ? 'Sign Up' : 'Login')}
                  className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-gray-50 hover:bg-gray-100 text-sm font-medium text-gray-700 hover:text-purple-600 transition-all duration-200 hover:scale-[1.02] transform focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 disabled:opacity-50 w-full"
                  disabled={loading}
                >
                  {currentState === 'Login' ? (
                    <>
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                      </svg>
                      Create an Account
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                      </svg>
                      Back to Login
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
