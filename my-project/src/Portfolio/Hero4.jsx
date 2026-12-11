
import React from 'react'
import redux from '../assets/redux.png'
import tour from '../assets/tour.png'
import unsplash from '../assets/unsplash.png'
import { FaGlobe } from "react-icons/fa6";

const Hero4 = () => {
  return (
    <div className='bg-slate-100 px-4 sm:px-6 lg:px-10 pb-16'>

      <h1 className='text-3xl sm:text-4xl font-serif pb-4 pt-16 sm:pt-20'>
        Web Creation
      </h1>

      <hr />

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10'>

        {/* First Project */}
        <div className='w-full hover:scale-105 transition duration-700 bg-white rounded-lg shadow-md overflow-hidden'>

          <img
            src={redux}
            alt="Redux Shopping Cart Project"
            className='w-full h-52 sm:h-60 lg:h-64 object-cover'
          />

          <div className='px-5 sm:px-6 pt-6 pb-8'>

            <h3 className='text-xl pb-4'>First Project</h3>

            <p className='text-justify text-sm sm:text-base leading-relaxed'>
              Experience Redux's power in action with this dynamic shopping cart. Add, remove, and adjust item quantities seamlessly while prices and totals update in real-time.
            </p>

            <FaGlobe
              size={35}
              className='mt-6 text-gray-600 hover:text-black cursor-pointer transition'
            />

          </div>
        </div>

        {/* Second Project */}
        <div className='w-full hover:scale-105 transition duration-700 bg-white rounded-lg shadow-md overflow-hidden'>

          <img
            src={tour}
            alt="Second Project"
            className='w-full h-52 sm:h-60 lg:h-64 object-cover'
          />

          <div className='px-5 sm:px-6 pt-6 pb-8'>

            <h3 className='text-xl pb-4'>Second Project</h3>

            <p className='text-justify text-sm sm:text-base leading-relaxed'>
              Explore dynamic content manipulation with this project featuring a card displaying text. Increase word count with a click, revealing more content. Easily remove the card for a streamlined user experience.
            </p>

            <FaGlobe
              size={35}
              className='mt-6 text-gray-600 hover:text-black cursor-pointer transition'
            />

          </div>
        </div>

        {/* Third Project */}
        <div className='w-full hover:scale-105 transition duration-700 bg-white rounded-lg shadow-md overflow-hidden'>

          <img
            src={unsplash}
            alt="Unsplash API Project"
            className='w-full h-52 sm:h-60 lg:h-64 object-cover'
          />

          <div className='px-5 sm:px-6 pt-6 pb-8'>

            <h3 className='text-xl pb-4'>Third Project</h3>

            <p className='text-justify text-sm sm:text-base leading-relaxed'>
              Discover stunning visuals with ease using this project powered by the Unsplash API. Utilizing Axios, search for images effortlessly through a sleek search bar interface.
            </p>

            <FaGlobe
              size={35}
              className='mt-6 text-gray-600 hover:text-black cursor-pointer transition'
            />

          </div>
        </div>

      </div>
    </div>
  )
}

export default Hero4
