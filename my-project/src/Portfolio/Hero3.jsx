
import React from 'react'
import code from '../assets/codeimage.svg'

const Hero3 = () => {
  return (
    <div className='bg-white px-5 sm:px-8 lg:px-12 py-12 sm:py-16'>

      <div className='flex flex-col md:flex-row justify-around gap-8 lg:gap-12 items-center'>

        {/* Image Section */}
        <div className='w-full md:w-1/2 flex justify-center'>
          <img
            src={code}
            alt="Code And Coffee"
            className='w-full max-w-sm sm:max-w-md lg:max-w-lg h-auto'
          />
        </div>

        {/* Text Section */}
        <div className='w-full md:w-1/2'>

          <h1 className='text-2xl sm:text-3xl font-bold pb-3'>
            Code And Coffee
          </h1>

          <hr />

          <p className='text-justify pt-5 text-sm sm:text-base leading-relaxed'>
            I'm Iman, a seasoned web developer with expertise in React and component-based projects. With a year of experience, I've mastered Redux for global state management and wield Axios for seamless data fetching. Let's collaborate and transform your ideas into digital brilliance!
          </p>

        </div>

      </div>

    </div>
  )
}

export default Hero3
