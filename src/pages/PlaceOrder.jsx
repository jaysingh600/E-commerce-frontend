import React, { useContext, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import axios from 'axios'
import { ShopContext } from '../context/ShopContext'
import { PayPalButtons, usePayPalScriptReducer } from "@paypal/react-paypal-js";
import { assets } from '../assets/assets'

const PlaceOrder = () => {
  const navigate = useNavigate()
  const { backendUrl, token, delivery_fee, cartItems, products, clearCart } = useContext(ShopContext)
  const [method, setMethod] = useState('PayPal')
  const [loading, setLoading] = useState(false)
  const [subtotal, setSubtotal] = useState(0)
  const [isFormValid, setIsFormValid] = useState(false)
  const [{ isPending }] = usePayPalScriptReducer();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    pincode: '',
    streetAddress: '',
    city: '',
    state: '',
    country: ''
  })

  useEffect(() => {
    let total = 0;
    for (const [itemId, sizeQuantities] of Object.entries(cartItems)) {
      const product = products.find(p => p._id === itemId);
      if (product) {
        const totalQuantity = Object.values(sizeQuantities).reduce((sum, qty) => sum + qty, 0);
        total += product.price * totalQuantity;
      }
    }
    setSubtotal(total);
  }, [cartItems, products]);

  const handleInputChange = (e) => {
    const newFormData = {
      ...formData,
      [e.target.name]: e.target.value
    };
    setFormData(newFormData);
    
    const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'pincode', 'streetAddress', 'city', 'state', 'country'];
    const isValid = requiredFields.every(field => newFormData[field] && newFormData[field].trim() !== '');
    setIsFormValid(isValid);
  }

  const getOrderItems = () => {
    const orderItems = [];
    for (const [itemId, sizeQuantities] of Object.entries(cartItems)) {
      const product = products.find(p => p._id === itemId);
      if (product) {
        for (const [size, quantity] of Object.entries(sizeQuantities)) {
          if (quantity > 0) {
            orderItems.push({
              _id: itemId,
              name: product.name,
              price: product.price,
              size: size,
              quantity: quantity,
              image: Array.isArray(product.image) ? product.image : [product.image]
            });
          }
        }
      }
    }
    return orderItems;
  }

  const handleProceedToPayment = (e) => {
    e.preventDefault();
    if (!isFormValid) {
      toast.error('Please fill in all required fields');
      return;
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-8">
      <h1 className="text-2xl font-semibold mb-8">Place Order</h1>
      
      {/* Delivery Information Form */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-6">Delivery Information</h2>
          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={formData.firstName}
                onChange={handleInputChange}
                className="w-full p-2 border rounded"
              />
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={handleInputChange}
                className="w-full p-2 border rounded"
              />
            </div>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full p-2 border rounded"
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleInputChange}
              className="w-full p-2 border rounded"
            />
            <input
              type="text"
              name="streetAddress"
              placeholder="Street Address"
              value={formData.streetAddress}
              onChange={handleInputChange}
              className="w-full p-2 border rounded"
            />
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                name="city"
                placeholder="City"
                value={formData.city}
                onChange={handleInputChange}
                className="w-full p-2 border rounded"
              />
              <input
                type="text"
                name="state"
                placeholder="State"
                value={formData.state}
                onChange={handleInputChange}
                className="w-full p-2 border rounded"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                name="pincode"
                placeholder="PIN Code"
                value={formData.pincode}
                onChange={handleInputChange}
                className="w-full p-2 border rounded"
              />
              <input
                type="text"
                name="country"
                placeholder="Country"
                value={formData.country}
                onChange={handleInputChange}
                className="w-full p-2 border rounded"
              />
            </div>
          </form>
        </div>

        {/* Order Summary */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-6">Order Summary</h2>
          <div className="space-y-4">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>USD {subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Fee:</span>
              <span>USD {delivery_fee.toFixed(2)}</span>
            </div>
            <div className="border-t pt-4">
              <div className="flex justify-between font-semibold">
                <span>Total:</span>
                <span>USD {(subtotal + delivery_fee).toFixed(2)}</span>
              </div>
            </div>

            {/* Payment Method */}
            <div className="mt-6">
              <h3 className="font-semibold mb-4">Payment Method</h3>
              <div className="flex items-center space-x-2">
                <img src={assets.paypal_logo} alt="PayPal" className="h-6" />
                <span>PayPal</span>
              </div>
            </div>

            {/* PayPal Buttons */}
            {isFormValid && (
              <div className="mt-6">
                {isPending ? (
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
                    <p className="mt-2">Loading PayPal...</p>
                  </div>
                ) : (
                  <PayPalButtons
                    style={{
                      layout: 'vertical',
                      color: 'gold',
                      shape: 'rect',
                      label: 'pay'
                    }}
                    createOrder={async () => {
                      try {
                        setLoading(true);
                        const response = await axios.post(
                          `${backendUrl}/api/order/create-paypal-order`,
                          {
                            items: getOrderItems(),
                            amount: subtotal + delivery_fee,
                            address: formData
                          },
                          {
                            headers: {
                              'Content-Type': 'application/json',
                              Authorization: `Bearer ${token}`
                            }
                          }
                        );
                        
                        if (!response.data || !response.data.id) {
                          throw new Error('Invalid response from server');
                        }
                        return response.data.id;
                      } catch (error) {
                        console.error('Create order error:', error);
                        toast.error(error.response?.data?.error || 'Error creating order. Please try again.');
                        throw error;
                      } finally {
                        setLoading(false);
                      }
                    }}
                    onApprove={async (data) => {
                      try {
                        setLoading(true);
                        const response = await axios.post(
                          `${backendUrl}/api/order/capture-paypal-order`,
                          {
                            orderId: data.orderID
                          },
                          {
                            headers: {
                              'Content-Type': 'application/json',
                              Authorization: `Bearer ${token}`
                            }
                          }
                        );

                        if (response.data.success) {
                          clearCart();
                          toast.success('Payment successful! Redirecting to orders...');
                          navigate('/orders');
                        } else {
                          throw new Error('Payment capture failed');
                        }
                      } catch (error) {
                        console.error('Capture order error:', error);
                        toast.error(error.response?.data?.error || 'Payment failed. Please try again.');
                      } finally {
                        setLoading(false);
                      }
                    }}
                    onError={(err) => {
                      console.error('PayPal error:', err);
                      toast.error('Payment failed. Please try again later.');
                      setLoading(false);
                    }}
                    onCancel={() => {
                      toast.info('Payment cancelled by user');
                      setLoading(false);
                    }}
                  />
                )}
              </div>
            )}

            {!isFormValid && (
              <button
                onClick={() => toast.error('Please fill in all required fields')}
                className="w-full bg-gray-300 text-gray-600 py-3 rounded-md mt-4 cursor-not-allowed"
                disabled
              >
                Complete Delivery Information
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaceOrder;
