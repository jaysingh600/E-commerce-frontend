import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsLetterBox from '../components/NewsLetterBox'

const Shipping = () => {
  return (
    <div>
      <div className='text-2xl pt-8 border-t items-center'>
        <Title text1='Shipping' text2='Policy' />
      </div>

      <div className='flex flex-col my-10 md:flex-row gap-16'>
        <img src={assets.shipping_img} alt="shipping policy" className='w-full md:max-w-[450px]' />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>At Cosmo Shop, we partner with global suppliers and trusted shipping carriers to bring you the best products from around the world. Our commitment is to ensure your items reach you in perfect condition, no matter where they're coming from.</p>
          <p>We prioritize efficiency and reliability in our shipping process, keeping you informed every step of the way.</p>
        </div>
      </div>

      <div className='text-xl py-4'>
        <Title text1='SHIPPING' text2='INFORMATION' />
      </div>
      
      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b className='text-gray-800 text-xl'>Order Processing:</b>
          <p className='text-gray-600'>Each order is processed promptly and carefully. You'll receive a confirmation email once your order is on its way.</p>
        </div>

        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b className='text-gray-800 text-xl'>Tracking Orders:</b>
          <p className='text-gray-600'>Stay informed with real-time tracking updates throughout your order's journey to your doorstep.</p>
        </div>

        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b className='text-gray-800 text-xl'>Delivery Updates:</b>
          <p className='text-gray-600'>Receive notifications about your package's status via email and SMS to keep you in the loop.</p>
        </div>
      </div>

      <div className='flex flex-col gap-8 mb-20 px-4'>
        <div>
          <h3 className='text-xl font-bold mb-4'>Our Shipping Process</h3>
          <p className='text-gray-600'>We work diligently to ensure your order reaches you as quickly as possible:</p>
          <ul className='list-disc ml-6 mt-2 text-gray-600'>
            <li>Orders are processed and shipped as soon as they're received</li>
            <li>Delivery times vary based on product availability and your location</li>
            <li>International sourcing may affect delivery schedules</li>
            <li>We maintain constant communication with our suppliers to minimize delays</li>
          </ul>
        </div>

        <div>
          <h3 className='text-xl font-bold mb-4'>Shipping Methods</h3>
          <p className='text-gray-600'>We offer flexible shipping options to meet your needs:</p>
          <ul className='list-disc ml-6 mt-2 text-gray-600'>
            <li>Standard Shipping (Free on orders above $50)</li>
            <li>Express Delivery (Additional charges apply, where available)</li>
            <li>Priority Processing available for urgent orders</li>
          </ul>
        </div>

        <div>
          <h3 className='text-xl font-bold mb-4'>Shipping Considerations</h3>
          <p className='text-gray-600'>Please note:</p>
          <ul className='list-disc ml-6 mt-2 text-gray-600'>
            <li>We ship to all locations across the World</li>
            <li>Delivery times may vary based on product source and destination</li>
            <li>Some products may require special handling</li>
            <li>Weather conditions and local events may impact delivery schedules</li>
          </ul>
        </div>

        <div>
          <h3 className='text-xl font-bold mb-4'>Order Tracking</h3>
          <p className='text-gray-600'>Stay updated with your order status:</p>
          <ul className='list-disc ml-6 mt-2 text-gray-600'>
            <li>Log into your Cosmo Shop account</li>
            <li>Visit the "My Orders" section</li>
            <li>Click on your order number</li>
            <li>Access detailed tracking information</li>
          </ul>
        </div>

        <div>
          <h3 className='text-xl font-bold mb-4'>Our Commitment</h3>
          <p className='text-gray-600'>While delivery times may vary, we are committed to:</p>
          <ul className='list-disc ml-6 mt-2 text-gray-600'>
            <li>Processing your order as quickly as possible</li>
            <li>Keeping you informed throughout the shipping process</li>
            <li>Ensuring your items arrive in perfect condition</li>
            <li>Providing responsive customer support for any shipping queries</li>
          </ul>
        </div>

        <div>
          <h3 className='text-xl font-bold mb-4'>Contact Information</h3>
          <p className='text-gray-600'>For any questions about shipping or delivery, please contact our Shipping Support team at shipping@cosmoshop</p>
        </div>
      </div>

      <NewsLetterBox />
    </div>
  )
}

export default Shipping