import React, { useContext, useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import RelatedProduct from "../components/RelatedProduct";
import { toast } from 'react-toastify';

const generateReviews = (productName, category) => {
  const reviewCount = Math.floor(Math.random() * (150 - 50 + 1)) + 50;
  const overallRating = (Math.random() * (4.8 - 3.8) + 3.8).toFixed(1);
  
  const reviewTemplates = {
    clothing: [
      "I'm usually skeptical about online shopping, but this exceeded my expectations! The material feels premium.",
      "Not bad, but the sizing chart could be more accurate. Had to return for a different size.",
      "Been looking for something like this for ages! The fit is *chef's kiss*",
      "Decent quality for the price point. Washed it twice so far, holds up well.",
      "My new go-to! Already ordered another one in a different color 😊",
      "The photos don't do it justice - looks way better in person!",
      "A bit pricey but worth every penny. The quality speaks for itself.",
      "Super comfy! Just wish it came in more colors...",
      "Perfect for both casual and formal occasions. Really versatile piece!",
      "The attention to detail is impressive. You can tell it's well-made."
    ],
    electronics: [
      "After comparing different options, glad I went with this one! No regrets.",
      "The setup was a bit tricky but customer service was super helpful.",
      "Been using it for a month - battery life is decent but not amazing.",
      "Great value for money! Does everything I need and then some.",
      "My only complaint is the charging cable is a bit short, but the device itself? *chef's kiss*",
      "Way better than my old one. The upgrade was totally worth it!",
      "Not perfect but definitely gets the job done. Solid 4/7 stars.",
      "The features are amazing once you figure them all out!",
      "A bit of a learning curve but now I can't live without it.",
      "Impressive tech for the price point! Really happy with this purchase."
    ],
    accessories: [
      "Such a cute addition to my collection! Gets lots of compliments.",
      "The quality is decent but the price seems a bit steep for what it is.",
      "Perfect size for daily use. Really practical!",
      "Love the design but the clasp feels a bit flimsy.",
      "Bought it as a gift and they absolutely loved it! 🎁",
      "Not exactly what I expected but growing on me tbh.",
      "The details are so pretty! Definitely recommend.",
      "Been using it daily for weeks and still looks brand new!",
      "Smaller than I thought but actually works better this way.",
      "Really unique piece! Haven't seen anything like it elsewhere."
    ]
  };

  const reviewEmojis = ["😊", "👌", "💯", "🙌", "⭐", "💪", "👍", "🔥", "✨", ""];
  const commonPhrases = [
    "Honestly,", "TBH,", "IMO,", "Not gonna lie,", "Y'all,", "Real talk -", 
    "Quick update:", "Fun fact:", "Pro tip:", ""
  ];

  const names = {
    male: ["James", "Michael", "David", "John", "Robert", "William", "Richard", "Thomas", "Christopher", "Daniel", "Matthew", "Anthony", "Donald", "Steven", "Paul", "Andrew", "Joshua", "Kenneth", "Kevin", "Brian"],
    female: ["Mary", "Jennifer", "Linda", "Patricia", "Elizabeth", "Susan", "Jessica", "Sarah", "Karen", "Nancy", "Lisa", "Margaret", "Betty", "Sandra", "Ashley", "Dorothy", "Emily", "Michelle", "Amanda", "Helen"]
  };

  const getRandomDate = () => {
    const now = new Date();
    const pastDate = new Date(now.setDate(now.getDate() - Math.floor(Math.random() * 60)));
    return pastDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  const reviews = [];
  const productType = category.toLowerCase();
  const templates = reviewTemplates[productType] || reviewTemplates.clothing;

  for (let i = 0; i < reviewCount; i++) {
    const gender = Math.random() > 0.5 ? 'male' : 'female';
    const name = names[gender][Math.floor(Math.random() * names[gender].length)];
    
    // More natural rating distribution
    let rating;
    const rnd = Math.random();
    if (rnd > 0.85) rating = 3;      // 15% chance
    else if (rnd > 0.55) rating = 4;  // 30% chance
    else rating = 5;                  // 55% chance

    const verified = Math.random() > 0.2;
    const hasEmoji = Math.random() > 0.7;
    const hasPhrase = Math.random() > 0.7;

    let review = templates[Math.floor(Math.random() * templates.length)];
    
    // Add natural language elements
    if (hasPhrase) {
      const phrase = commonPhrases[Math.floor(Math.random() * commonPhrases.length)];
      review = `${phrase} ${review.toLowerCase()}`;
    }
    
    if (hasEmoji) {
      const emoji = reviewEmojis[Math.floor(Math.random() * reviewEmojis.length)];
      review = `${review} ${emoji}`;
    }

    // Occasionally mention product name naturally
    if (Math.random() > 0.85 && productName) {
      const phrases = [
        `Got the ${productName} and `,
        `Finally tried the ${productName}... `,
        `About the ${productName}: `,
        `Just unboxed my ${productName}! `
      ];
      review = phrases[Math.floor(Math.random() * phrases.length)] + review.toLowerCase();
    }

    reviews.push({
      name,
      rating,
      date: getRandomDate(),
      verified,
      review,
      helpful: Math.floor(Math.random() * 50), // Random helpful votes
      location: Math.random() > 0.7 ? ["New York", "California", "Texas", "Florida", "Illinois"][Math.floor(Math.random() * 5)] : null // Sometimes show location
    });
  }

  // Sort by date (newest first)
  reviews.sort((a, b) => new Date(b.date) - new Date(a.date));

  return { reviews, overallRating, reviewCount };
};

const Product = () => {
  const { productId } = useParams();
  const { products, currency, addToCart } = useContext(ShopContext);
  const [productData, setProductData] = useState(null);
  const [image, setImage] = useState("");
  const [size, setSize] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const [selectedTab, setSelectedTab] = useState('description');
  const [reviewData, setReviewData] = useState(null);
  const [visibleReviews, setVisibleReviews] = useState(10);
  const [loadingMore, setLoadingMore] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [hoverRating, setHoverRating] = useState(0);
  const reviewSectionRef = useRef(null);

  // Function to get initials from name
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase();
  };

  // Function to get background color based on name
  const getInitialsBg = (name) => {
    const colors = [
      'bg-blue-500', 'bg-green-500', 'bg-yellow-500', 
      'bg-purple-500', 'bg-pink-500', 'bg-indigo-500'
    ];
    const index = name.length % colors.length;
    return colors[index];
  };

  const fetchProductData = () => {
    products.map((item) => {
      if (item._id === productId) {
        setProductData(item);
        setImage(item.image[0]);
        return null;
      }
    });
  };

  useEffect(() => {
    fetchProductData();
  }, [productId]);

  useEffect(() => {
    if (productData) {
      setReviewData(generateReviews(productData.name, productData.category));
    }
  }, [productData]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);  

  const handleAddToCart = async () => {
    // Check if "Fix" size is available
    const hasFixSize = productData.sizes && productData.sizes.includes("Fix");
    
    // If "Fix" size exists, use it directly
    if (hasFixSize) {
      const success = await addToCart(productData._id, "Fix");
      if (success) {
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 2000);
      }
      return;
    }

    // For other cases, require size selection
    if (!size) {
      toast.error("Please select a size", {
        autoClose: 1000
      });
      return;
    }

    const success = await addToCart(productData._id, size);
    if (success) {
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000);
    }
  };

  const handleReviewClick = () => {
    setShowNotification(true);
    setTimeout(() => {
      setShowNotification(false);
    }, 3000); // Hide after 3 seconds
  };

  const scrollToReviews = () => {
    setSelectedTab('reviews');
    // Add small delay to ensure tab switch happens before scroll
    setTimeout(() => {
      reviewSectionRef.current?.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start'
      });
    }, 100);
  };

  return productData ? (
    <div className="border-t-2 pt-10 transition-opacity ease-in-out duration-500 opacity-100">
      <div className="flex gap-12 sm:gap-12 flex-col sm:flex-row">
        {/* Product Image Gallery */}
        <div className="flex-1 flex flex-col-reverse gap-3 sm:flex-row">
          {/* Thumbnail Gallery */}
          <div className="flex sm:flex-col overflow-hidden justify-between sm:justify-normal sm:w-[18.7%] w-full p-2">
            <div className="flex sm:flex-col w-full gap-2 justify-between">
              {productData.image.map((item, index) => (
                <div 
                  key={index} 
                  className="relative group cursor-pointer w-[22%] sm:w-full"
                  onClick={() => setImage(item)}
                >
                  <div className="absolute inset-0 group-hover:bg-opacity-10 transition-all duration-300 rounded-lg"></div>
                  <img
                    src={item}
                    className={`w-full aspect-square object-cover sm:mb-3 flex-shrink-0 rounded-lg transition-transform duration-300 ${
                      image === item ? 'ring-2 ring-black' : ''
                    } group-hover:scale-105`}
                    alt={`Product view ${index + 1}`}
                  />
                </div>
              ))}
            </div>
          </div>
          {/* Main Image */}
          <div className="w-full sm:w-[80%] relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-gray-200 to-gray-300 rounded-lg blur opacity-0 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
            <img src={image} className="w-full h-auto relative rounded-lg shadow-lg" alt={productData.name} />
          </div>
        </div>

        {/* Product Info */}
        <div className="flex-1 flex flex-col">
          <h1 className="text-2xl font-medium mt-2 text-gray-800">{productData.name}</h1>
          
          {/* Rating Card */}
          <div 
            className="inline-flex items-center gap-1 mt-2 cursor-pointer group relative"
            onClick={scrollToReviews}
            onMouseLeave={() => setHoverRating(0)}
          >
            <div className="flex items-center gap-3 bg-white rounded-xl p-3 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 hover:border-yellow-200">
              <div className="flex gap-1 relative">
                {/* Background Stars */}
                <div className="flex gap-1 absolute">
                  {[1,2,3,4,5].map((star) => (
                    <svg 
                      key={`bg-${star}`}
                      className="w-5 h-5 text-gray-200"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                {/* Foreground Stars */}
                <div className="flex gap-1 relative z-10">
                  {[1,2,3,4,5].map((star) => (
                    <svg 
                      key={`fg-${star}`}
                      className={`w-5 h-5 transition-all duration-300 transform
                        ${star <= (hoverRating || Math.round(reviewData?.overallRating || 0)) 
                          ? 'text-yellow-400 scale-110 drop-shadow-sm' 
                          : 'text-transparent'
                        }
                        ${hoverRating ? 'hover:rotate-12' : ''}
                      `}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      onMouseEnter={() => setHoverRating(star)}
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-sm font-medium text-gray-700 group-hover:text-gray-900 transition-colors duration-300">
                  <span className="text-yellow-500 group-hover:text-yellow-600">
                    {Math.round(reviewData?.overallRating || 0)}
                  </span>
                  <span className="mx-1">•</span>
                  <span>
                    {reviewData?.reviewCount || 0} {reviewData?.reviewCount === 1 ? 'review' : 'reviews'}
                  </span>
                </div>
                <svg 
                  className="w-5 h-5 text-gray-400 transform group-hover:translate-x-1 transition-all duration-300 group-hover:text-yellow-500" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>

          <p className="mt-5 text-3xl font-medium text-gray-900">
            {currency}
            <span className="text-black">{productData.price}</span>
          </p>

          <p className="mt-5 text-gray-600 leading-relaxed">
            {productData.description}
          </p>

          {/* Size Selection */}
          <div className="flex flex-col gap-4 my-8">
            <p className="text-gray-800 font-medium">Select Size</p>
            <div className="flex gap-3">
              {productData.sizes.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setSize(item)}
                  className={`relative overflow-hidden px-6 py-2 rounded-lg transition-all duration-300 transform hover:scale-105
                    ${size === item 
                      ? "bg-black text-white shadow-lg" 
                      : "bg-gray-100 text-gray-800 hover:bg-gray-200"
                    }`}
                >
                  <span className="relative z-10">{item}</span>
                  {size === item && (
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-800 to-black"></div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Add to Cart Button */}
          <div className="flex flex-col gap-3">
            <button
              onClick={handleAddToCart}
              className="group relative md:w-4/5 overflow-hidden bg-black text-white px-8 py-3 text-sm rounded-lg transition-all duration-300 hover:shadow-lg active:scale-95"
            >
              <span className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-50 transition-opacity duration-300"></span>
              <span className="relative">ADD TO CART</span>
            </button>
            {showSuccess && (
              <p className="text-green-600 mt-2 text-sm flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Product successfully added to cart!
              </p>
            )}
          </div>

          <hr className="mt-8 sm:w-4/5 border-gray-200" />
          
          {/* Features */}
          <div className="text-sm text-gray-600 mt-5 space-y-3">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
              <p>100% Original Product</p>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8 4-8-4m16 0l-8 4m8 4l-8 4m8-4v10M4 7l8 4v10M4 7v10l8 4" />
              </svg>
              <p>Free Shipping is available on orders over $50</p>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 15v-1a4 4 0 00-4-4H8m0 0l3 3m-3-3l3-3m9 14V5a2 2 0 00-2-2H6a2 2 0 01-2-2v-1a2 2 0 012-2h2.5"></path>
              </svg>
              <p>Easy Return and exchange within 7 days after delivery</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="mt-20">
        <div className="flex">
          <button 
            className={`px-6 py-3 text-sm font-medium cursor-pointer transition-all duration-300 border-b-2 ${
              selectedTab === 'description' 
                ? 'border-black text-black' 
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
            onClick={() => setSelectedTab('description')}
          >
            Description
          </button>
          <button 
            className={`px-6 py-3 text-sm font-medium cursor-pointer transition-all duration-300 border-b-2 ${
              selectedTab === 'reviews' 
                ? 'border-black text-black' 
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
            onClick={() => setSelectedTab('reviews')}
          >
            Reviews({reviewData?.reviewCount || '...'})
          </button>
        </div>

        {selectedTab === 'description' ? (
          <div className="flex flex-col gap-4 border rounded-b-lg px-6 py-6 text-sm text-gray-600 bg-gray-50">
            <p className="leading-relaxed">
              {productData.description || "An e-commerce website is a platform that allows businesses to sell products or services to customers over the internet. It typically includes a shopping cart, payment processing, and shipping options. E-commerce websites have gained popularity in recent years due to the convenience and accessibility of online shopping."}
            </p>
            <p className="leading-relaxed">
              Customer satisfaction is our top priority. so please provide your
              valuable feedback. If you have any questions or concerns, please
              contact us.
            </p>
          </div>
        ) : (
          <div ref={reviewSectionRef} className="border p-4 sm:p-6 relative overflow-x-hidden">
            {/* Notification Toast */}
            <div 
              className={`fixed top-4 right-4 bg-white shadow-lg rounded-lg overflow-hidden transition-all duration-300 transform ${
                showNotification ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
              } z-50 max-w-sm w-full mx-4 sm:mx-0`}
            >
              <div className="p-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <svg className="h-6 w-6 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <div className="ml-4 w-0 flex-1">
                    <p className="text-sm font-medium text-gray-900">Purchase Required</p>
                    <p className="mt-1 text-sm text-gray-500">Please purchase this product to write a review.</p>
                    <div className="mt-3 flex gap-3">
                      <button
                        onClick={() => {
                          setShowNotification(false);
                          addToCart(productId);
                        }}
                        className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-full shadow-sm text-white bg-black hover:bg-gray-800 focus:outline-none"
                      >
                        Add to Cart
                      </button>
                      <button
                        onClick={() => setShowNotification(false)}
                        className="inline-flex items-center px-3 py-1.5 border border-gray-200 text-xs font-medium rounded-full text-gray-700 bg-white hover:bg-gray-50 focus:outline-none"
                      >
                        Dismiss
                      </button>
                    </div>
                  </div>
                  <div className="ml-4 flex-shrink-0 flex">
                    <button
                      className="rounded-md inline-flex text-gray-400 hover:text-gray-500 focus:outline-none"
                      onClick={() => setShowNotification(false)}
                    >
                      <span className="sr-only">Close</span>
                      <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
              {/* Progress bar */}
              <div className="h-1 bg-gray-100">
                <div 
                  className="h-full bg-black transition-all duration-[3000ms] ease-linear"
                  style={{ width: showNotification ? '0%' : '100%' }}
                ></div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 mb-8 bg-gray-50 p-4 sm:p-6 rounded-lg">
              <div className="text-4xl sm:text-5xl font-bold text-gray-800">{reviewData?.overallRating}</div>
              <div className="flex flex-col gap-2">
                <div className="flex gap-1">
                  {[1,2,3,4,5].map((star) => (
                    <svg 
                      key={star} 
                      className={`w-6 h-6 ${star <= Math.round(reviewData?.overallRating || 0) ? 'text-yellow-400' : 'text-gray-300'}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-gray-600">Based on {reviewData?.reviewCount} verified ratings</p>
                <div className="flex gap-4 mt-2">
                  <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full">90% Recommend</span>
                  <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full">Top Rated Product</span>
                </div>
              </div>
              <div className="w-full sm:ml-auto mt-4 sm:mt-0">
                <button 
                  onClick={handleReviewClick}
                  className="w-full sm:w-auto bg-black text-white px-6 py-2 rounded-full hover:bg-gray-800 transition"
                >
                  Write a Review
                </button>
              </div>
            </div>
            
            <div className="space-y-6 overflow-x-hidden">
              {reviewData?.reviews.slice(0, visibleReviews).map((review, index) => (
                <div key={index} className="border-b pb-6 last:border-b-0">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-0">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 flex-shrink-0 rounded-full ${getInitialsBg(review.name)} flex items-center justify-center text-white font-medium`}>
                        {getInitials(review.name)}
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <div className="flex gap-0.5 flex-shrink-0">
                            {[1,2,3,4,5].map((star) => (
                              <svg 
                                key={star} 
                                className={`w-4 h-4 ${star <= review.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                          <span className="font-medium truncate">{review.name}</span>
                          {review.location && (
                            <span className="text-gray-500 text-sm hidden sm:inline">from {review.location}</span>
                          )}
                        </div>
                        {review.verified && (
                          <span className="inline-block mt-1 text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Verified Purchase</span>
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-gray-500 order-first sm:order-none">{review.date}</p>
                  </div>
                  <p className="mt-3 text-gray-700 break-words">{review.review}</p>
                  <div className="mt-3 flex items-center gap-4">
                    <button className="text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"></path>
                      </svg>
                      Helpful ({review.helpful})
                    </button>
                    <button className="text-sm text-gray-500 hover:text-gray-700">Report</button>
                  </div>
                </div>
              ))}
            </div>
            
            {reviewData && visibleReviews < reviewData.reviews.length && (
              <div className="mt-8 text-center">
                <button 
                  className="bg-gray-100 text-gray-800 px-6 py-2 rounded-full hover:bg-gray-200 transition"
                  onClick={() => {
                    setLoadingMore(true);
                    setTimeout(() => {
                      setVisibleReviews(prev => prev + 10);
                      setLoadingMore(false);
                    }, 500);
                  }}
                  disabled={loadingMore}
                >
                  {loadingMore ? 'Loading...' : 'Load More Reviews'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Related Products Section */}
      {productData && (
        <RelatedProduct category={productData.category} />
      )}
    </div>
  ) : (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-pulse flex flex-col items-center gap-4">
        <div className="w-16 h-16 border-4 border-gray-200 border-t-black rounded-full animate-spin"></div>
        <p className="text-gray-600">Loading product...</p>
      </div>
    </div>
  );
};

export default Product;
