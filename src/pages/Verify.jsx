import React from 'react'
import { ShopContext } from '../context/ShopContext'
import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'  
import { useSearchParams } from 'react-router-dom';
import { useEffect } from 'react';
import { toast } from 'react-toastify';
import axios from 'axios';

const Verify = () => {

  const {navigate, token, setCartItems, backendUrl} = useContext(ShopContext);
  const [searchParams, setSearchParams] = useSearchParams();

  const success = searchParams.get('success');
  const orderId = searchParams.get('orderId');

  const verifyPayment = async () => {
      try{
        if(!token) {
          return null;

        }
        
        const response = await axios.post(backendUrl + `/api/order/verifyRazorpay`,{success,orderId},{
          headers:{
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          }
        })

        if(response.data.success){
          setCartItems({});
          navigate('/orders')
        } else{
            toast.error(response.data.message)
            navigate('/cart')
        }
      }
      catch(error) {
        console.log(error)
        toast.error(error.message)
      }
  }

  useEffect(() => {
    verifyPayment();
  }, [token])

  return (
    <div>

    </div>
  )
}

export default Verify

