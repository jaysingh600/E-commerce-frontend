import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { PayPalScriptProvider } from "@paypal/react-paypal-js";
import Home from './pages/Home'
import Collection from './pages/Collection'
import About from './pages/About'
import Contact from './pages/Contact'
import Product from './pages/Product'
import Cart from './pages/Cart'
import PlaceOrder from './pages/PlaceOrder'
import Orders from './pages/Orders'
import Profile from './pages/Profile'
import Navbar from './components/navbar'
import Footer from './components/Footer'
import SearchBar from './components/SearchBar'
import { ToastContainer, toast } from 'react-toastify';
import Login from './pages/Login';
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import Return from './pages/Return'
import Shipping from './pages/Shipping'
import Verify from './pages/Verify'

const paypalInitialOptions = {
  clientId: import.meta.env.VITE_PAYPAL_CLIENT_ID_SANDBOX,
  currency: "USD",
  intent: "capture",
};

const App = () => {
  return (
    <PayPalScriptProvider options={paypalInitialOptions}>
      <div className='px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>
        <ToastContainer />
        <Navbar />
        <SearchBar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/collection' element={<Collection />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/product/:productId' element={<Product />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/place-order' element={<PlaceOrder />} />
          <Route path='/orders' element={<Orders />} />
          <Route path='/profile' element={<Profile />} />
          <Route path='/login' element={<Login />} />
          <Route path='/privacy' element={<Privacy />} />
          <Route path='/terms' element={<Terms />} />
          <Route path='/return' element={<Return />} />
          <Route path='/shipping' element={<Shipping />} />
          <Route path='/verify' element={<Verify />} />
        </Routes>
        <Footer />
      </div>
    </PayPalScriptProvider>
  )
}

export default App
