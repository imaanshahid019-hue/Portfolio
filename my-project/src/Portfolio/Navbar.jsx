import React from 'react'

const Navbar = () => {
  return (
    <div className='bg-green-100 h-20 sm:h-24 sm:flex p-3 gap-x-10 px-14 items-center '>
   <h1 className='font-bold text-4xl '>Web Dev</h1>
   <ul className='flex text-xl gap-x-4'>
    <li>Home</li>
    <li>Skills</li>
    <li>About</li>
    <li>Projects</li>
   </ul>
    </div>
  )
}

export default Navbar