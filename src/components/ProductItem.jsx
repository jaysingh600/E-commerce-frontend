import React, { memo } from 'react';
import { useNavigate } from 'react-router-dom';
import { assets } from '../assets/assets';

const ProductItem = memo(({ product }) => {
  const navigate = useNavigate();

  if (!product) {
    return null;
  }

  const { _id, name, price, image } = product;

  const handleClick = () => {
    navigate(`/product/${_id}`);
  };

  return (
    <div 
      onClick={handleClick}
      className="group cursor-pointer bg-white rounded-2xl p-2 shadow-sm hover:shadow-md will-change-transform transition-shadow duration-200"
    >
      <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-50">
        <img
          src={Array.isArray(image) ? image[0] : image}
          alt={name}
          loading="lazy"
          className="w-full h-full object-contain transform-gpu group-hover:scale-105 transition-transform duration-200"
          onError={(e) => {
            e.target.src = assets.default_product;
            e.target.onerror = null;
          }}
        />
      </div>
      <div className="p-2">
        <h3 className="font-medium text-gray-800 mt-2 truncate">{name}</h3>
        <p className="text-purple-600 font-semibold mt-1">${price?.toFixed(2)}</p>
      </div>
    </div>
  );
});

ProductItem.displayName = 'ProductItem';

export default ProductItem;
