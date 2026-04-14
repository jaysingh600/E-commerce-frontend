import React from 'react'
import { ShopContext } from '../context/ShopContext'
import { useState, useEffect, useContext } from 'react'
import ProductItem from './ProductItem';
import Title from './Title';

const RelatedProduct = ({category}) => {
  const {products} = useContext(ShopContext);
  const [related, setRelated] = useState([]);
  
  useEffect(() => {
    if (products.length > 0 && category) {
      let productsCopy = products.slice();
      productsCopy = productsCopy.filter((item) => category === item.category);
      setRelated(productsCopy.slice(0, 4));
    }
  }, [products, category]);
  
  if (related.length === 0) return null;

  return (
    <div className='my-24'>
      <div className='text-center mb-12'>
        <h2 className='text-4xl font-medium'>
          <span className='text-gray-400'>RELATED</span>{' '}
          <span className='text-gray-800'>PRODUCTS</span>
        </h2>
      </div>
      <div 
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} 
        className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'
      >
        {related.map((item) => (
          <ProductItem
            key={item._id}
            product={item}
          />
        ))}
      </div>
    </div>
  )
}

export default RelatedProduct
