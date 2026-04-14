import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsLetterBox from '../components/NewsLetterBox'

const Contact = () => {
  return (
    <div className="bg-white">
      <div className='text-center text-2xl pt-10 border-t'>
        <Title text1='Contact' text2='Us' />
      </div>
      
      {/* Main Content */}
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-12 items-center'>
          {/* Left Side - Image */}
          <div className='relative group'>
            <div className='absolute -inset-1 bg-gradient-to-r from-pink-600 to-purple-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200'></div>
            <img 
              src={assets.contact_img} 
              alt='contact' 
              className='relative rounded-lg shadow-2xl transform transition duration-500 hover:scale-105'
            />
          </div>

          {/* Right Side - Contact Info */}
          <div className='space-y-8'>
            {/* Company Info */}
            <div className='bg-white p-8 rounded-lg shadow-lg border border-gray-100'>
              <h2 className='text-2xl font-bold text-gray-800 mb-6'>Cosmo Shop</h2>
              <p className='text-gray-600 mb-6'>An online store for all your needs related to fashion, beauty and more.</p>
              
              {/* Contact Details */}
              <div className='space-y-4'>
                <div className='flex items-center space-x-4 text-gray-600'>
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>925-554-0203</span>
                </div>
                <div className='flex items-center space-x-4 text-gray-600'>
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>cosmoshop897@gmail.com</span>
                </div>
              </div>
            </div>

            {/* Careers Section */}
            <div className='bg-gradient-to-r from-purple-50 to-pink-50 p-8 rounded-lg shadow-sm'>
              <h3 className='text-xl font-semibold text-gray-800 mb-4'>Careers at Cosmo Shop</h3>
              <p className='text-gray-600 mb-6'>Join our dynamic team and be part of something extraordinary. We're always looking for passionate individuals to help shape the future of online shopping.</p>
              <button className='group relative inline-flex items-center justify-center overflow-hidden rounded-lg bg-black px-8 py-4 text-white transition duration-300 ease-out hover:scale-105'>
                <span className="absolute inset-0 h-full w-full bg-gradient-to-br from-pink-600 via-purple-600 to-blue-600 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100"></span>
                <span className="relative flex items-center gap-2">
                  Join Our Team
                  <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <NewsLetterBox />
    </div>
  )
}

export default Contact
