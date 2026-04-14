import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsLetterBox from '../components/NewsLetterBox'

const Privacy = () => {
  return (
    <div>
      <div className='text-2xl pt-8 border-t items-center'>
        <Title text1='Privacy' text2='Policy' />
      </div>

      <div className='flex flex-col my-10 md:flex-row gap-16'>
        <img src={assets.privacy_img} alt="privacy" className='w-full md:max-w-[450px]' />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>At Cosmo Shop, we value and respect your privacy. This Privacy Policy outlines how we collect, use, and protect your personal information when you use our e-commerce platform. We are committed to ensuring the security and confidentiality of your data while providing you with a seamless shopping experience for fashion, beauty, and electronics products.</p>
          <p>This policy applies to all services offered through our website and related applications. By using our services, you agree to the collection and use of information as described in this policy.</p>
        </div>
      </div>

      <div className='text-xl py-4'>
        <Title text1='KEY' text2='PRIVACY ASPECTS' />
      </div>
      
      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b className='text-gray-800 text-xl'>Information We Collect:</b>
          <p className='text-gray-600'>We collect personal information such as name, email, shipping address, and payment details necessary for processing your orders. We also gather browsing behavior and preferences to enhance your shopping experience.</p>
        </div>

        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b className='text-gray-800 text-xl'>Data Protection:</b>
          <p className='text-gray-600'>Your data is protected using industry-standard security measures. We employ encryption, secure servers, and regular security audits to safeguard your information.</p>
        </div>

        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b className='text-gray-800 text-xl'>Your Rights:</b>
          <p className='text-gray-600'>You have the right to access, modify, or delete your personal data. Contact our support team for any privacy-related concerns or data requests.</p>
        </div>
      </div>

      <div className='flex flex-col gap-8 mb-20 px-4'>
        <div>
          <h3 className='text-xl font-bold mb-4'>How We Use Your Information</h3>
          <p className='text-gray-600'>We use your information to:</p>
          <ul className='list-disc ml-6 mt-2 text-gray-600'>
            <li>Process and fulfill your orders</li>
            <li>Provide customer support and respond to inquiries</li>
            <li>Send order updates and shipping notifications</li>
            <li>Improve our products and services</li>
            <li>Personalize your shopping experience</li>
            <li>Send promotional offers (with your consent)</li>
          </ul>
        </div>

        <div>
          <h3 className='text-xl font-bold mb-4'>Cookie Policy</h3>
          <p className='text-gray-600'>We use cookies to enhance your browsing experience, analyze site traffic, and personalize content. You can control cookie preferences through your browser settings.</p>
        </div>

        <div>
          <h3 className='text-xl font-bold mb-4'>Contact Us</h3>
          <p className='text-gray-600'>If you have any questions about our Privacy Policy or how we handle your data, please contact our Privacy Team at privacy@cosmoshop</p>
        </div>
      </div>

      <NewsLetterBox />
    </div>
  )
}

export default Privacy