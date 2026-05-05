import React from 'react'
import {Link} from 'react-router-dom';
import { navLinks } from '../data/navLinks'

function Navbar() {
  return (
    <nav className='bg-gray-600 text-white py-4 px-4 font-bold'>
        <div className='flex  justify-between items-center'>
            <div>Welcome</div>
            <ul className='flex gap-5'>
                {navLinks.map((data) => (
    <li key={data.id}>
        <Link to={data.ref}>{data.name}</Link>
    </li>
))}

            </ul>
        </div>
    </nav>
  );
}

export default Navbar