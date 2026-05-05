import React from 'react';
import { Link } from 'react-router-dom';

function ProductCard({ product }) {
  return (
    <div className="p-4">
      
      <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 h-full 
      flex flex-col">
        
        <div className="flex justify-center items-center p-4">
          <img
            src={product.image}
            alt={product.title}
            className="h-[200px] object-contain"
          />
        </div>

        <div className="flex flex-col flex-grow px-4 pb-4">
          
          <h6 className="text-sm font-semibold line-clamp-2">
            {product.title}
          </h6>

          <h5 className="text-blue-600 font-bold text-lg mt-2">
            ${product.price}
          </h5>

          <Link
            to={`/product/${product.id}`}
            className="mt-auto bg-blue-600 text-white text-center py-2 rounded-lg hover:bg-blue-700 transition"
          >
            View More
          </Link>

        </div>
      </div>

    </div>
  );
}

export default ProductCard;