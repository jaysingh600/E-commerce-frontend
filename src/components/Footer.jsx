import React from "react";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <div>
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-gray-700">
        <div className="space-y-4 text-center sm:text-left">
          <div className="flex justify-center sm:justify-start">
            <img src={assets.logo} alt="logo" className="w-20 h-14 sm:w-30 sm:h-20" />
          </div>
          <p className="w-full md:w-2/3 text-gray-500 mx-auto sm:mx-0">
            Your ultimate hub for trendy electronics, beauty, and fashion. Shop
            the latest, stay stylish, and enjoy a seamless shopping experience!
          </p>
        </div>
        <div className="text-center sm:text-left">
          <p className="text-xl font-medium mb-5">Quick Links</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li className="hover:underline decoration-1 transition-all duration-300">
              <Link
                to="/"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              >
                Home
              </Link>
            </li>
            <li className="hover:underline decoration-1 transition-all duration-300">
              <Link
                to="/about"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              >
                About
              </Link>
            </li>
            <li className="hover:underline decoration-1 transition-all duration-300">
              <Link
                to="/contact"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div className="text-center sm:text-left">
          <p className="text-xl font-medium mb-5">Policies</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li className="hover:underline decoration-1 transition-all duration-300">
              <Link
                to="/privacy"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              >
                Privacy
              </Link>
            </li>
            <li className="hover:underline decoration-1 transition-all duration-300">
              <Link
                to="/terms"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              >
                Terms & Conditions
              </Link>
            </li>
            <li className="hover:underline decoration-1 transition-all duration-300">
              <Link
                to="/return"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              >
                Return
              </Link>
            </li>
            <li className="hover:underline decoration-1 transition-all duration-300">
              <Link
                to="/shipping"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              >
                Shipping
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="">
        <hr />
        <p className="py-5 text-sm text-center">
          Copyright 2025 @Cosmo-Shop All Rights Reserved
        </p>
      </div>
    </div>
  );
};

export default Footer;
