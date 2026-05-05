import React from 'react'

function About() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
  <div className="text-center mb-12">
    <h1 className="text-4xl font-bold text-gray-800 mb-4">About us</h1>
    <p className="text-gray-600 max-w-2xl mx-auto">
      Welcome to our store! We provide high-quality products at the best prices. 
      Our goal is to give customers a smooth and enjoyable shopping experience.
    </p>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
    
    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow text-center">
      <div className="text-blue-600 mb-4 flex justify-center text-3xl">
        ⭐
      </div>
      <h3 className="text-xl font-semibold mb-2">Quality Products</h3>
      <p className="text-gray-500 text-sm">We ensure top quality in every product.</p>
    </div>

    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow text-center">
      <div className="text-blue-600 mb-4 flex justify-center text-3xl">
        🚚
      </div>
      <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
      <p className="text-gray-500 text-sm">Quick and reliable delivery service.</p>
    </div>

    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow text-center">
      <div className="text-blue-600 mb-4 flex justify-center text-3xl">
        💰
      </div>
      <h3 className="text-xl font-semibold mb-2">Best prices</h3>
      <p className="text-gray-500 text-sm">Affordable prices for everyone.</p>
    </div>

  </div>
</div>
  )
}

export default About