import React from 'react'
import Link from 'next/link'

const Navbar = () => {
  return (
    <nav className='m-3 rounded-full h-16 bg-purple-700 bg-opacity-30 backdrop-filter backdrop-blur-lg flex justify-between px-5 items-center text-white shadow-lg py-5'>
      <div className="logo font-bold text-2xl"> 
        <Link href="/">Sam Links</Link>
      </div>
      <ul className='flex justify-center gap-6 items-center'>
        <Link href="/"><li className='hover:bg-purple-500 hover:bg-opacity-20 p-3 rounded-lg transition duration-300'>Home</li></Link>
        <Link href="/about"><li className='hover:bg-purple-500 hover:bg-opacity-20 p-3 rounded-lg transition duration-300'>About</li></Link>
        <Link href="/shorten"><li className='hover:bg-purple-500 hover:bg-opacity-20 p-3 rounded-lg transition duration-300'>Shorten</li></Link>
        <Link href="/contact"><li className='hover:bg-purple-500 hover:bg-opacity-20 p-3 rounded-lg transition duration-300'>Contact Us</li></Link>
        <li className='flex gap-3'>
          <Link href="/shorten"><button className='bg-purple-500 bg-opacity-30 backdrop-filter backdrop-blur-lg rounded-lg shadow-lg p-3 py-1 font-bold hover:bg-opacity-50 transition duration-300'>Try Now</button></Link>
          <Link href="/github"><button className='bg-purple-500 bg-opacity-30 backdrop-filter backdrop-blur-lg rounded-lg shadow-lg p-3 py-1 font-bold hover:bg-opacity-50 transition duration-300'>GitHub</button></Link>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar