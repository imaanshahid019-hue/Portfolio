
import React from 'react'
import { FaHtml5 } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io";
import { FaReact } from "react-icons/fa";

const Hero2 = () => {
  return (
    <div className='bg-slate-100 px-5 sm:px-8 lg:px-12 py-12 sm:py-16'>

      <h1 className='text-3xl sm:text-4xl font-serif pb-5'>
        Tech Stack
      </h1>

      <hr />

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 pt-10'>

        {/* HTML & CSS */}
        <div className='w-full'>
          <FaHtml5 size={60} className='text-green-600' />

          <h2 className='font-bold text-xl sm:text-2xl py-4'>
            HTML & CSS
          </h2>

          <p className='text-justify text-sm sm:text-base leading-relaxed'>
            Highly skilled in HTML & CSS, adeptly crafting visually appealing and responsive websites for optimal user experiences.
          </p>
        </div>

        {/* JavaScript */}
        <div className='w-full'>
          <IoLogoJavascript size={60} className='text-green-600' />

          <h2 className='font-bold text-xl sm:text-2xl py-4'>
            JavaScript
          </h2>

          <p className='text-justify text-sm sm:text-base leading-relaxed'>
            Expertise in JavaScript, building interactive and dynamic web applications with a focus on seamless user interactions and functionality.
          </p>
        </div>

        {/* React */}
        <div className='w-full'>
          <FaReact size={60} className='text-green-600' />

          <h2 className='font-bold text-xl sm:text-2xl py-4'>
            React
          </h2>

          <p className='text-justify text-sm sm:text-base leading-relaxed'>
            Advanced proficiency in React, developing efficient and interactive front-end applications with a strong emphasis on component-based architecture.
          </p>
        </div>

      </div>
    </div>
  )
}

export default Hero2
