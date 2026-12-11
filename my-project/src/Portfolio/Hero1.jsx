import React from 'react'
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { CiTwitter } from "react-icons/ci";
import mobile from '../assets/mobileimage.svg'

const Hero1 = () => {
  return (
    <div className='bg-green-100  flex justify-between h-[70vh] py-32 px-14 items-center md:gap-x-10'>
      <div className='w-96'>
     <h1 className='text-5xl font-bold'>I'm Iman</h1>
     <h3 className='text-2xl pt-6'>Front-End Developer</h3>
     <p className='text-xl py-4'>Turning Ideas Into Interactive Reality</p>
     <div className='flex gap-4 text-5xl text-gray-600'>
     <FaGithub  className='hover:text-black'/>
    <FaLinkedin className='hover:text-black' />
     <CiTwitter  className='hover:text-black'/>
     </div>
     </div>
     <div>
    <img src={mobile} alt="" className='w-96 hidden md:flex' />
    </div>
    </div>
  )
}

export default Hero1