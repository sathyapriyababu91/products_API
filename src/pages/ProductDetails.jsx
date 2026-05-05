import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState('');
  const [qty, setQty] = useState(1);

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        setProduct(res.data);
        setSelectedImage(res.data.image);
      })
      .catch((err) => console.log(err));
  }, [id]);

  if (!product)
    return <h3 className="text-center mt-10 text-lg">Loading...</h3>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      
      <div className="bg-white shadow-md hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 rounded-xl p-6 
      flex flex-col md:flex-row gap-8">
        
        
        <div className="w-full md:w-1/3 flex flex-col items-center">
          
          
          <div className="overflow-hidden">
            <img
              src={selectedImage}
              alt={product.title}
              className="h-[300px] object-contain hover:scale-110 transition duration-300"
            />
          </div>

          
          <div className="flex gap-2 mt-4">
            {[product.image, product.image, product.image].map((img, index) => (
              <img
                key={index}
                src={img}
                alt=""
                onClick={() => setSelectedImage(img)}
                className="h-16 w-16 object-contain border p-1 cursor-pointer hover:border-blue-500"
              />
            ))}
          </div>
        </div>

       
        <div className="w-full md:w-2/3 space-y-4 text-center md:text-left">
          
         
          <span className="inline-block bg-green-500 text-white text-sm px-3 py-1 rounded-full">
            {product.category}
          </span>

          
          <h2 className="text-2xl md:text-3xl font-bold">
            {product.title}
          </h2>

         
          <div className="text-xl font-bold text-blue-600">
            ${product.price}
            <span className="text-gray-500 text-sm ml-2">
              ⭐ {product.rating?.rate} ({product.rating?.count} reviews)
            </span>
          </div>

          
          <p className="text-gray-700 leading-relaxed">
            {product.description}
          </p>

        
          <div className="flex flex-col md:flex-row items-center gap-4 mt-4">
            
           
            <div className="flex items-center border rounded-lg">
              <button
                onClick={() => setQty(qty > 1 ? qty - 1 : 1)}
                className="px-3 py-1"
              >
                -
              </button>

              <span className="px-4">{qty}</span>

              <button
                onClick={() => setQty(qty + 1)}
                className="px-3 py-1"
              >
                +
              </button>
            </div>

           
            <button className="bg-yellow-400 px-5 py-2 rounded-lg hover:bg-yellow-500 transition">
              Add to Cart
            </button>

          </div>

          
          <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition">
            Buy Now
          </button>

        </div>
      </div>

    </div>
  );
}

export default ProductDetails;