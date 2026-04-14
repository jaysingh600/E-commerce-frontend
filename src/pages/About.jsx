import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsLetterBox from '../components/NewsLetterBox'

const About = () => {
  return (
    <div className="bg-white">
      <div className='text-2xl pt-8 border-t'>
        <Title text1='About' text2='Us' />
      </div>

      {/* Main Content */}
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-12 items-center'>
          {/* Left Side - Image */}
          <div className='relative group'>
            <div className='absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200'></div>
            <img 
              src={assets.about_img} 
              alt="about" 
              className='relative rounded-lg shadow-2xl transform transition duration-500 hover:scale-105'
            />
          </div>

          {/* Right Side - Content */}
          <div className='space-y-6 text-gray-600'>
            <div className='bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg'>
              <p className='leading-relaxed'>
                Welcome to Cosmo Shop, your ultimate destination for trendy fashion, premium beauty products, and the latest electronic gadgets. We offer a diverse collection for men, women, and kids, ensuring style and quality for every occasion.
              </p>
            </div>

            <div className='bg-white p-6 rounded-lg shadow-sm border border-gray-100'>
              <p className='leading-relaxed'>
                At Cosmo Shop, we are committed to providing top-quality products, seamless shopping experiences, and exceptional customer service. Shop with confidence and elevate your lifestyle with us.
              </p>
            </div>

            <div className='space-y-4'>
              <h3 className='text-xl font-bold text-gray-800'>Our Mission</h3>
              <p className='leading-relaxed'>
                Our mission is to provide the best products and services to our customers, and to be a leader in the online shopping industry.
              </p>
              <p className='font-medium text-gray-800'>
                Explore. Shop. Experience the best—only at Cosmo Shop!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className='bg-gradient-to-b from-white to-gray-50 py-16'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center mb-12'>
            <Title text1={`WHY`} text2={`CHOOSE US`} />
          </div>
          
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            {/* Quality Card */}
            <div className='group bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-purple-200'>
              <div className='flex flex-col gap-4'>
                <div className='w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300'>
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>
                <h3 className='text-xl font-bold text-gray-800'>Quality Assurance</h3>
                <p className='text-gray-600'>Quality is our top priority. We only sell products that we would use ourselves.</p>
              </div>
            </div>

            {/* Convenience Card */}
            <div className='group bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-pink-200'>
              <div className='flex flex-col gap-4'>
                <div className='w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300'>
                  <svg className="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className='text-xl font-bold text-gray-800'>Convenience</h3>
                <p className='text-gray-600'>We ensure that all products are delivered on time and in perfect condition.</p>
              </div>
            </div>

            {/* Customer Service Card */}
            <div className='group bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-200'>
              <div className='flex flex-col gap-4'>
                <div className='w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300'>
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <h3 className='text-xl font-bold text-gray-800'>Customer Service</h3>
                <p className='text-gray-600'>We are here to help you with any questions or concerns you may have.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <NewsLetterBox />
    </div>
  )
}

export default About
