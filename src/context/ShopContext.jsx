import { createContext } from "react";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
export const ShopContext = createContext();
import { useNavigate } from "react-router-dom";
import axios from "axios";

const ShopContextProvider = (props) => {
  const currency = "$";
  const delivery_fee = 0; // Changed to 0 for free delivery
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [cartItems, setCartItems] = useState({});
  const [products, setProducts] = useState([]);
  const [token, setToken] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  // Initialize app state
  useEffect(() => {
    const initializeApp = async () => {
      try {
        setIsLoading(true);
        // 1. Load products first
        await getProductsData();
        
        // 2. Check authentication state
        const savedToken = localStorage.getItem('token');
        if (savedToken) {
          setToken(savedToken);
          
          // 3. Load cart data if authenticated
          const userStr = localStorage.getItem('user');
          if (userStr) {
            try {
              const userData = JSON.parse(userStr);
              if (userData && userData._id) {
                const response = await axios.post(
                  `${backendUrl}/api/cart/get`,
                  { userId: userData._id },
                  {
                    headers: {
                      Authorization: `Bearer ${savedToken}`,
                    },
                  }
                );

                if (response.data.success) {
                  setCartItems(response.data.cartData || {});
                }
              }
            } catch (error) {
              console.error('Error parsing user data:', error);
              // Clear invalid data
              localStorage.removeItem('token');
              localStorage.removeItem('user');
              setToken("");
              setCartItems({});
            }
          }
        }
      } catch (error) {
        console.error('Error initializing app:', error);
        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          setToken("");
        }
        setCartItems({});
      } finally {
        setIsLoading(false);
      }
    };

    initializeApp();
  }, []);

  const getProductsData = async () => {
    try {
      const response = await axios.get(backendUrl + '/api/product/list');
      if (response.data.success) {
        setProducts(response.data.products);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error("Error loading products:", error);
      toast.error("Failed to load products. Please refresh the page.");
    }
  };

  // Load cart data when token changes
  useEffect(() => {
    const loadCartData = async () => {
      if (!token) {
        setCartItems({});
        return;
      }

      const userStr = localStorage.getItem('user');
      if (!userStr) {
        setCartItems({});
        return;
      }

      try {
        const userData = JSON.parse(userStr);
        const response = await axios.post(
          `${backendUrl}/api/cart/get`,
          { userId: userData._id },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.data.success) {
          setCartItems(response.data.cartData || {});
        } else {
          setCartItems({});
        }
      } catch (error) {
        console.error('Error loading cart:', error);
        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          setToken("");
          navigate('/login');
        }
        setCartItems({});
      }
    };

    if (token && !isLoading) {
      loadCartData();
    }
  }, [token, isLoading]);

  const getCartAmount = () => {
    let total = 0;
    try {
      for (const itemId in cartItems) {
        const item = cartItems[itemId];
        if (item && typeof item === 'object') {
          const product = products.find((p) => p._id === itemId);
          if (product) {
            // Sum up quantities for all sizes
            const totalQuantity = Object.values(item).reduce((sum, qty) => sum + qty, 0);
            total += product.price * totalQuantity;
          }
        }
      }
    } catch (error) {
      console.error("Error calculating cart amount:", error);
    }
    return total;
  };

  const getCartCount = () => {
    let totalCount = 0;
    try {
      for (const itemId in cartItems) {
        const item = cartItems[itemId];
        if (item && typeof item === 'object') {
          // Sum up quantities for all sizes
          totalCount += Object.values(item).reduce((sum, qty) => sum + qty, 0);
        }
      }
    } catch (error) {
      console.error("Error calculating cart count:", error);
    }
    return totalCount;
  };

  const addToCart = async (itemId, size) => {
    if (!token) {
      toast.error("Please login to add items to cart");
      navigate("/login");
      return;
    }

    const userStr = localStorage.getItem("user");
    if (!userStr) {
      toast.error("Please login to add items to cart");
      navigate("/login");
      return;
    }

    try {
      const userData = JSON.parse(userStr);
      const response = await axios.post(
        `${backendUrl}/api/cart/add`,
        {
          userId: userData._id,
          itemId,
          size: size || "Default"
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {
        const newCartItems = { ...cartItems };
        if (!newCartItems[itemId]) {
          newCartItems[itemId] = {};
        }
        const sizeKey = size || "Default";
        newCartItems[itemId][sizeKey] = (newCartItems[itemId][sizeKey] || 0) + 1;
        setCartItems(newCartItems);
        toast.success("Added to cart!",{
          autoClose: 1000
        });
      }
    } catch (error) {
      console.error("Error adding to cart:", error);
      toast.error("Failed to add item to cart",{
        autoClose: 1000
      });
    }
  };

  const removeFromCart = async (itemId, size) => {
    if (!token) {
      toast.error("Please login to remove from cart");
      navigate("/login");
      return;
    }

    const userStr = localStorage.getItem("user");
    if (!userStr) {
      toast.error("Please login to remove from cart");
      navigate("/login");
      return;
    }

    try {
      const userData = JSON.parse(userStr);
      const response = await axios.post(
        `${backendUrl}/api/cart/remove`,
        {
          userId: userData._id,
          itemId,
          size: size || "Default"
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {
        const newCartItems = { ...cartItems };
        if (newCartItems[itemId]) {
          if (size) {
            delete newCartItems[itemId][size];
            if (Object.keys(newCartItems[itemId]).length === 0) {
              delete newCartItems[itemId];
            }
          } else {
            delete newCartItems[itemId];
          }
        }
        setCartItems(newCartItems);
        toast.success("Removed from cart!");
      }
    } catch (error) {
      console.error("Error removing from cart:", error);
      toast.error("Failed to remove item from cart");
    }
  };

  const updateQuantity = async (itemId, size, quantity) => {
    // Check authentication first
    if (!token) {
      toast.error("Please login to update cart");
      navigate("/login");
      return false;
    }

    // Get user data
    const user = localStorage.getItem("user");
    if (!user) {
      toast.error("Please login to update cart");
      navigate("/login");
      return false;
    }

    const userData = JSON.parse(user);

    try {
      const response = await axios.post(
        `${backendUrl}/api/cart/update`,
        {
          userId: userData._id,
          itemId,
          size,
          quantity
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {
        // Update local cart state after successful backend update
        let cartData = structuredClone(cartItems);
        if (!cartData[itemId]) {
          cartData[itemId] = {};
        }
        cartData[itemId][size] = quantity;
        setCartItems(cartData);
        
        toast.success("Cart updated!", {
          autoClose: 1000,
        });
        return true;
      } else {
        toast.error(response.data.message || "Failed to update cart", {
          autoClose: 1000,
        });
        return false;
      }
    } catch (error) {
      console.error("Error updating cart:", error.response?.data || error);
      if (error.response?.data?.message === "No Authorization. Please login again!") {
        // Clear invalid token
        localStorage.removeItem("token");
        setToken("");
        navigate("/login");
      }
      toast.error(error.response?.data?.message || "Failed to update cart", {
        autoClose: 1000,
      });
      return false;
    }
  };

  // Clear cart function
  const clearCart = async () => {
    try {
      const userStr = localStorage.getItem("user");
      if (!userStr) return;

      const userData = JSON.parse(userStr);
      await axios.post(
        `${backendUrl}/api/cart/delete`,
        { userId: userData._id },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setCartItems({});
      // toast.success("Cart cleared successfully!");
    } catch (error) {
      console.error("Error clearing cart:", error);
      // toast.error("Failed to clear cart");
      throw error;
    }
  };

  const contextValue = {
    currency,
    delivery_fee,
    backendUrl,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    token,
    setToken,
    cartItems,
    setCartItems,
    products,
    setProducts,
    addToCart,
    removeFromCart,
    getCartAmount,
    getCartCount,
    isLoading,
    updateQuantity,
    clearCart
  };

  return (
    <ShopContext.Provider value={contextValue}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
