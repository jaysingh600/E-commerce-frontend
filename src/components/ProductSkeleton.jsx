import React from 'react';

const ProductSkeleton = () => {
  return (
    <div className="group relative overflow-hidden rounded-xl bg-white p-3 shadow-sm transition-shadow hover:shadow-md">
      {/* Image skeleton with enhanced 3D effect */}
      <div className="relative pb-[125%] rounded-lg overflow-hidden mb-4">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-100 via-gray-200 to-gray-100">
          {/* Shimmer overlay */}
          <div className="absolute inset-0 animate-[shimmer_2s_infinite]">
            <div className="h-full w-full bg-gradient-to-r from-transparent via-white/40 to-transparent transform -translate-x-full animate-[wave_1.5s_infinite]"></div>
          </div>
          
          {/* Realistic image placeholder elements */}
          <div className="absolute inset-0 grid place-items-center">
            <svg className="w-12 h-12 text-gray-300" fill="none" viewBox="0 0 24 24">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16.2L4 7.8C4 6.12 4 5.28 4.327 4.638C4.615 4.074 5.074 3.615 5.638 3.327C6.28 3 7.12 3 8.8 3L15.2 3C16.88 3 17.72 3 18.362 3.327C18.926 3.615 19.385 4.074 19.673 4.638C20 5.28 20 6.12 20 7.8L20 16.2C20 17.88 20 18.72 19.673 19.362C19.385 19.926 18.926 20.385 18.362 20.673C17.72 21 16.88 21 15.2 21H8.8C7.12 21 6.28 21 5.638 20.673C5.074 20.385 4.615 19.926 4.327 19.362C4 18.72 4 17.88 4 16.2Z"/>
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M11.5 8.5C11.5 9.88071 10.3807 11 9 11C7.61929 11 6.5 9.88071 6.5 8.5C6.5 7.11929 7.61929 6 9 6C10.3807 6 11.5 7.11929 11.5 8.5Z"/>
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19.9999 14.7076L17.7449 12.4526C16.8893 11.597 15.5073 11.597 14.6517 12.4526L6.35278 20.7515"/>
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19.9999 17.6076L18.8449 16.4526C17.9893 15.597 16.6073 15.597 15.7517 16.4526L13.3528 18.8515"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Product details container with glass effect */}
      <div className="space-y-3 bg-white/50 backdrop-blur-sm p-2 rounded-lg">
        {/* Title lines with gradient and staggered animation */}
        <div className="space-y-2">
          <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded-full animate-[pulse_2s_infinite_0.2s]"></div>
          <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded-full w-2/3 animate-[pulse_2s_infinite_0.4s]"></div>
        </div>

        {/* Price with special styling */}
        <div className="flex items-center space-x-2">
          <div className="h-6 w-20 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded-full animate-[pulse_2s_infinite_0.6s]"></div>
          {/* Sale badge placeholder */}
          <div className="h-5 w-12 bg-red-100 rounded-full animate-[pulse_2s_infinite_0.8s]"></div>
        </div>

        {/* Rating stars placeholder */}
        <div className="flex space-x-1">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="w-4 h-4 bg-gradient-to-r from-yellow-100 via-yellow-50 to-yellow-100 rounded-full animate-[pulse_2s_infinite]" style={{ animationDelay: `${i * 0.2}s` }}></div>
          ))}
        </div>
      </div>

      {/* Hover effect overlay */}
      <div className="absolute inset-0 bg-white/0 group-hover:bg-black/5 transition-colors duration-200 pointer-events-none"></div>
    </div>
  );
};

export const ProductGridSkeleton = ({ count = 5 }) => {
  return (
    <>
      <style>
        {`
          @keyframes wave {
            0% {
              transform: translateX(-100%);
            }
            50%, 100% {
              transform: translateX(100%);
            }
          }

          @keyframes shimmer {
            0% {
              opacity: 0.1;
            }
            50% {
              opacity: 0.8;
            }
            100% {
              opacity: 0.1;
            }
          }

          @keyframes pulse {
            0%, 100% {
              opacity: 0.9;
              transform: scale(1);
            }
            50% {
              opacity: 0.2;
              transform: scale(0.98);
            }
          }

          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
        {Array(count).fill(null).map((_, index) => (
          <div 
            key={index} 
            className="animate-[fadeIn_0.6s_ease-out] transform"
            style={{ 
              animationDelay: `${index * 0.1}s`,
              animationFillMode: 'backwards'
            }}
          >
            <ProductSkeleton />
          </div>
        ))}
      </div>
    </>
  );
};

export default ProductSkeleton;
