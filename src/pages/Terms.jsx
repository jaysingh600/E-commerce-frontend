import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsLetterBox from '../components/NewsLetterBox'

const Terms = () => {
  return (
    <div>
      <div className='text-2xl pt-8 border-t items-center'>
        <Title text1='Terms &' text2='Conditions' />
      </div>

      <div className='flex flex-col my-10 md:flex-row gap-16'>
        <img src={assets.terms_img} alt="terms" className='w-full md:max-w-[450px]' />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>Welcome to Cosmo Shop. By accessing and using our website, you agree to comply with and be bound by the following terms and conditions. These terms apply to all visitors, users, and customers who wish to browse or make purchases through our e-commerce platform.</p>
          <p>Please read these terms carefully before using our services. Your access to and use of our services is conditioned on your acceptance of and compliance with these terms.</p>
        </div>
      </div>

      <div className='text-xl py-4'>
        <Title text1='KEY' text2='TERMS' />
      </div>
      
      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b className='text-gray-800 text-xl'>Account Terms:</b>
          <p className='text-gray-600'>You must be at least 18 years old to use our services. You are responsible for maintaining the security of your account and password.</p>
        </div>

        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b className='text-gray-800 text-xl'>Purchase Terms:</b>
          <p className='text-gray-600'>All purchases are subject to product availability. We reserve the right to refuse service to anyone for any reason at any time.</p>
        </div>

        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b className='text-gray-800 text-xl'>Shipping Policy:</b>
          <p className='text-gray-600'>Delivery times may vary based on location and product availability. We strive to process orders within 24-48 hours.</p>
        </div>
      </div>

      <div className='flex flex-col gap-8 mb-20 px-4'>
        <div>
          <h3 className='text-xl font-bold mb-4'>Product Information</h3>
          <p className='text-gray-600'>We strive to display our products as accurately as possible. However:</p>
          <ul className='list-disc ml-6 mt-2 text-gray-600'>
            <li>We do not guarantee that product colors will be displayed accurately on your device</li>
            <li>Product availability and prices are subject to change without notice</li>
            <li>We reserve the right to limit quantities of any products</li>
            <li>Product descriptions may be updated as new information becomes available</li>
          </ul>
        </div>

        <div>
          <h3 className='text-xl font-bold mb-4'>Payment Terms</h3>
          <p className='text-gray-600'>We accept various payment methods including credit cards, debit cards, and other electronic payment systems. All payments must be made in full before orders are processed. Prices are in the displayed currency and include applicable taxes.</p>
        </div>

        <div>
          <h3 className='text-xl font-bold mb-4'>Return Policy</h3>
          <p className='text-gray-600'>Products can be returned within 7 days of delivery if they are unused and in their original packaging. Some items may be non-returnable for hygiene reasons. Please refer to our detailed return policy for more information.</p>
        </div>

        <div>
          <h3 className='text-xl font-bold mb-4'>Intellectual Property</h3>
          <p className='text-gray-600'>All content on this website, including text, graphics, logos, and images, is the property of Cosmo Shop and is protected by applicable copyright and trademark laws.</p>
        </div>

        <div>
          <h3 className='text-xl font-bold mb-4'>Contact Information</h3>
          <p className='text-gray-600'>If you have any questions about our Terms & Conditions, please contact our Customer Service team at terms@cosmoshop</p>
        </div>
      </div>

      <NewsLetterBox />
    </div>
  )
}

export default Terms