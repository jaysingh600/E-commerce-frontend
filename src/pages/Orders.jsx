import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import Title from '../components/Title';
import { assets } from '../assets/assets';
import { ShopContext } from '../context/ShopContext';
import { BsBox, BsCheck2Circle, BsTruck, BsGear } from 'react-icons/bs';

const getStatusInfo = (status) => {
  const statusMap = {
    'Order Placed': {
      icon: BsBox,
      color: 'text-cyan-500',
      bgColor: 'bg-cyan-100',
      textColor: 'text-cyan-800'
    },
    'Processing': {
      icon: BsGear,
      color: 'text-orange-500',
      bgColor: 'bg-orange-100',
      textColor: 'text-orange-800'
    },
    'Shipped': {
      icon: BsTruck,
      color: 'text-blue-500',
      bgColor: 'bg-blue-100',
      textColor: 'text-blue-800'
    },
    'Delivered': {
      icon: BsCheck2Circle,
      color: 'text-green-500',
      bgColor: 'bg-green-100',
      textColor: 'text-green-800'
    }
  };
  return statusMap[status] || {
    icon: BsBox,
    color: 'text-gray-500',
    bgColor: 'bg-gray-100',
    textColor: 'text-gray-800'
  };
};

const OrderStatusTracker = ({ status }) => {
  const statuses = ['Order Placed', 'Processing', 'Shipped', 'Delivered'];
  const currentIndex = statuses.indexOf(status);

  return (
    <div className="relative flex justify-between items-center w-full mt-6 mb-4">
      {/* Progress Bar */}
      <div className="absolute left-0 top-1/2 w-full h-1 bg-gray-200 -translate-y-1/2">
        <div 
          className="h-full bg-green-500 transition-all duration-500"
          style={{ width: `${(currentIndex / (statuses.length - 1)) * 100}%` }}
        ></div>
      </div>

      {/* Status Icons */}
      {statuses.map((s, index) => {
        const { icon: Icon, color, bgColor } = getStatusInfo(s);
        const isCompleted = index <= currentIndex;
        const isCurrent = index === currentIndex;

        return (
          <div key={s} className="relative z-10">
            <div 
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500
                ${isCompleted ? bgColor : 'bg-gray-200'}
                ${isCurrent ? 'ring-4 ring-offset-2 ring-gray-100' : ''}
              `}
            >
              <Icon 
                className={`w-4 h-4 ${isCompleted ? color : 'text-gray-400'}`}
              />
            </div>
            <p className={`absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs whitespace-nowrap
              ${isCompleted ? 'font-medium ' + color : 'text-gray-400'}
            `}>
              {s}
            </p>
          </div>
        );
      })}
    </div>
  );
};

const Orders = () => {
  const { backendUrl, token, currency } = useContext(ShopContext);
  const [orderData, setOrderData] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const loadOrderData = async () => {
    try {
      if (!token) {
        setLoading(false);
        return;
      }

      const response = await axios.get(`${backendUrl}/api/order/user`, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        }
      });

      if (response.data.success) {
        let allOrdersItem = [];
        response.data.orders?.forEach((order) => {
          order.items.forEach((item) => {
            allOrdersItem.push({
              ...item,
              status: order.status,
              orderId: order._id,
              date: order.createdAt,
              payment: order.payment,
              paymentMethod: order.paymentMethod,
              address: order.address
            });
          });
        });
        setOrderData(allOrdersItem);
      }
    } catch (error) {
      console.error('Error loading orders:', error);
      toast.error(error.response?.data?.message || "Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrderData();
  }, [token]);

  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-gray-600">Please login to view your orders</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <Title text1={"Your"} text2={"Orders"} />
          <p className="mt-2 text-sm text-gray-600">Track and manage your orders</p>
        </div>

        {orderData.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl shadow-sm">
            <img src={assets.empty_cart} alt="No orders" className="w-32 h-32 mx-auto mb-4 opacity-75" />
            <p className="text-lg text-gray-600">No orders found</p>
            <p className="mt-2 text-sm text-gray-500">Start shopping to see your orders here</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {orderData.map((item, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden">
                <div className="relative aspect-[4/3] w-full">
                  <img
                    src={Array.isArray(item.image) ? item.image[0] : item.image}
                    alt={item.name}
                    className="w-full h-full object-contain bg-gray-50"
                    onError={(e) => {
                      e.target.src = assets.default_product;
                      e.target.onerror = null;
                    }}
                  />
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-lg font-semibold line-clamp-2">{item.name}</h3>
                    <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                      item.status === 'Order Placed' ? 'bg-cyan-100 text-cyan-800' :
                      item.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                      item.status === 'Shipped' ? 'bg-blue-100 text-blue-800' :
                      item.status === 'Processing' ? 'bg-orange-100 text-orange-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {item.status}
                    </div>
                  </div>

                  {/* Order Status Tracker */}
                  <OrderStatusTracker status={item.status} />

                  <div className="space-y-3 text-sm">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-gray-500">Size</p>
                        <p className="font-medium">{item.size}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Quantity</p>
                        <p className="font-medium">{item.quantity}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Price</p>
                        <p className="font-medium">{currency}{item.price.toFixed(2)}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Payment</p>
                        <p className="font-medium">{item.paymentMethod}</p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-gray-100">
                      <p className="text-gray-500">Order Date</p>
                      <p className="font-medium">{new Date(item.date).toLocaleDateString()}</p>
                    </div>

                    <div className="pt-3 border-t border-gray-100">
                      <p className="text-gray-500">Order ID</p>
                      <p className="font-medium text-xs">{item.orderId}</p>
                    </div>

                    {item.address && (
                      <div className="pt-3 border-t border-gray-100">
                        <p className="text-gray-500 mb-2">Shipping Address</p>
                        <div className="bg-gray-50 rounded-lg p-3 text-sm">
                          <p className="font-medium">{item.address.firstName} {item.address.lastName}</p>
                          <p className="text-gray-600">{item.address.street}</p>
                          <p className="text-gray-600">{item.address.city}, {item.address.state} {item.address.pincode}</p>
                          <p className="text-gray-600">{item.address.phone}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
