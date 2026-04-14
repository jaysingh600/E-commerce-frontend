import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsLetterBox from '../components/NewsLetterBox'

const Return = () => {
  return (
    <div>
      <div className='text-2xl pt-8 border-t items-center'>
        <Title text1='Return' text2='Policy' />
      </div>

      <div className='flex flex-col my-10 md:flex-row gap-16'>
        <img src={assets.return_img} alt="return policy" className='w-full md:max-w-[450px]' />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>At Cosmo Shop, we want you to be completely satisfied with your purchase. We understand that sometimes a product may not meet your expectations, and we're here to help make the return process as smooth as possible.</p>
          <p>Our return policy is designed to be fair and transparent, ensuring that you can shop with confidence on our platform.</p>
        </div>
      </div>

      <div className='text-xl py-4'>
        <Title text1='RETURN' text2='GUIDELINES' />
      </div>
      
      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b className='text-gray-800 text-xl'>Return Window:</b>
          <p className='text-gray-600'>Items must be returned within 7 days of delivery. This ensures timely processing and maintains product quality.</p>
        </div>

        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b className='text-gray-800 text-xl'>Product Condition:</b>
          <p className='text-gray-600'>Products must be unused, unworn, and in their original packaging with all tags attached.</p>
        </div>

        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b className='text-gray-800 text-xl'>Refund Process:</b>
          <p className='text-gray-600'>Refunds are processed within 5-7 business days after we receive and inspect the returned item.</p>
        </div>
      </div>

      <div className='flex flex-col gap-8 mb-20 px-4'>
        <div>
          <h3 className='text-xl font-bold mb-4'>Non-Returnable Items</h3>
          <p className='text-gray-600'>For hygiene and safety reasons, the following items cannot be returned:</p>
          <ul className='list-disc ml-6 mt-2 text-gray-600'>
            <li>Intimate wear and undergarments</li>
            <li>Beauty products that have been opened or used</li>
            <li>Earrings and personal care items</li>
            <li>Items marked as "Final Sale" or "Non-Returnable"</li>
          </ul>
        </div>

        <div>
          <h3 className='text-xl font-bold mb-4'>Return Process</h3>
          <p className='text-gray-600'>To initiate a return:</p>
          <ul className='list-disc ml-6 mt-2 text-gray-600'>
            <li>Log into your account and go to your order history</li>
            <li>Select the item you wish to return</li>
            <li>Choose your reason for return</li>
            <li>Print the return shipping label</li>
            <li>Pack the item securely with all original packaging</li>
            <li>Drop off the package at the nearest courier location</li>
          </ul>
        </div>

        <div>
          <h3 className='text-xl font-bold mb-4'>Refund Options</h3>
          <p className='text-gray-600'>You can choose to receive your refund in one of the following ways:</p>
          <ul className='list-disc ml-6 mt-2 text-gray-600'>
            <li>Original payment method</li>
            <li>Store credit (with additional 5% bonus value)</li>
            <li>Bank transfer (processing time: 5-7 business days)</li>
          </ul>
        </div>

        <div>
          <h3 className='text-xl font-bold mb-4'>Damaged or Incorrect Items</h3>
          <p className='text-gray-600'>If you receive a damaged or incorrect item, please contact our customer service team within 24 hours of delivery. We will arrange for a return pickup and send you a replacement at no additional cost.</p>
        </div>

        <div>
          <h3 className='text-xl font-bold mb-4'>Contact Information</h3>
          <p className='text-gray-600'>For any questions about returns or refunds, please contact our Customer Service team at return@cosmoshop</p>
        </div>
      </div>

      <NewsLetterBox />
    </div>
  )
}

export default Return