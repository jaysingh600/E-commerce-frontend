import React from 'react'
import { useContext, useState, useEffect } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title';
import {assets} from '../assets/assets';
import CartTotal from '../components/CartTotal';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const {products, currency, cartItems, updateQuantity } = useContext(ShopContext);
  const navigate = useNavigate();
  const [cartData, setCartData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Only process cart data if products are loaded
    if (products.length > 0) {
      const tempData = [];
      for (const items in cartItems) {
        for (const item in cartItems[items]){
          if(cartItems[items][item] > 0){
            tempData.push({
              _id: items,
              size: item,
              quantity: cartItems[items][item],
            });
          }
        }
      }
      setCartData(tempData);
      setIsLoading(false);
    }
  }, [cartItems, products]);  

  if (isLoading) {
    return (
      <div className='border-t pt-14'>
        <div className='text-2xl mb-3'>
          <Title text1={`YOUR`} text2={`CART`}/>
        </div>
        <div className='text-center py-8'>Loading cart...</div>
      </div>
    );
  }

  return (
    <div className='border-t pt-14'>
      <div className='text-2xl mb-3'>
        <Title text1={`YOUR`} text2={`CART`}/>
      </div>

      <div>
        {cartData.length === 0 ? (
          <div className='text-center py-8'>Your cart is empty</div>
        ) : (
          cartData.map((item,index)=>{
            const productData = products.find((product)=> product._id === item._id);
            if (!productData) return null; // Skip if product not found
            
            return(
              <div key={index} className='py-4 border-t text-gray-700 grid grid-cols-[4fr_0.5fr_0.5fr_0.5fr] sm:grid-cols-[4fr_2fr_0.5fr] items-center gap-4'>
                <div className='flex item-start gap-6'>
                  <img src={productData.image?.[0]} alt={productData.name} className='w-16 sm:w-20' />
                  <div className='flex flex-col gap-y-1'>
                    <p className='text-xs sm:text-lg font-medium'>{productData.name}</p>
                    <div className='flex items-center gap-5 mt-2'>
                      <p className='text-sm'>{currency}{productData.price}</p>
                      <p className='px-2 sm:px-3 sm:py-1 border bg-slate-100'>{item.size}</p>
                    </div>
                  </div>
                </div>
                <input 
                  onChange={(e)=>e.target.value ===''|| e.target.value === '0' ? null : updateQuantity(item._id, item.size, Number(e.target.value))} 
                  type="number" 
                  min={1} 
                  defaultValue={item.quantity} 
                  className='border max-w-10 sm:max-w-20 px-1 sm:px-2 py-1 [&::-webkit-inner-spin-button]:opacity-100 [&::-webkit-outer-spin-button]:opacity-100' 
                />
                <img 
                  onClick={()=>updateQuantity(item._id, item.size, 0)} 
                  src={assets.bin_icon} 
                  alt="Remove item" 
                  className='w-4 mr-4 sm:w-5 cursor-pointer' 
                />
              </div>
            )
          })
        )}
      </div>

      {cartData.length > 0 && (
        <div className='flex justify-end my-20'>
          <div className='w-full sm:w-[450px]'>
            <CartTotal />
            <div className='w-full text-end'>
              <button 
                onClick={()=>navigate('/place-order')} 
                className='bg-black text-white text-sm my-8 px-8 py-3 cursor-pointer active:bg-gray-700'
              >
                PROCEED TO CHECKOUT
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Cart
