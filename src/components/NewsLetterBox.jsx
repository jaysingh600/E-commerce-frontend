import React, { useState } from "react";

const NewsLetterBox = () => {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const onSubmitHandler = (e) => {
    e.preventDefault();
    setEmail("");
    setIsSubmitted(true);

    // Reset after 2 seconds
    setTimeout(() => {
      setIsSubmitted(false);
    }, 2000);
  };

  return (
    <div className="text-center">
      <p className="text-xl font-medium text-gray-700">
        Subscribe now & get 20% off on your first purchase
      </p>
      <p className="text-gray-500 mt-3">
        Get the latest news and updates from our store.
      </p>

      {isSubmitted ? (
        <div className="w-full sm:w-1/2 mx-auto my-6 text-green-600 font-medium">
          Thank you for subscribing!
        </div>
      ) : (
        <form
          onSubmit={onSubmitHandler}
          className="w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border pl-3"
        >
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full sm:flex-1 outline-none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button
            type="submit"
            className="bg-black text-white text-xs px-10 py-4 cursor-pointer"
          >
            Subscribe
          </button>
        </form>
      )}
    </div>
  );
};

export default NewsLetterBox;
