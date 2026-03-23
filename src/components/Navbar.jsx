import React from 'react';
import {Menu,X} from "lucide-react";
import { useState } from 'react';

const Navbar = () => {
    const [MobileMenuIsOpen,setMobileMenuIsOpen]=useState(false);
  return (
  <nav className='fixed top-0 w-full z-50 transition-all duration-300 bg-slate-950/20 backdrop-blur-sm'> 
  <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
    <div className='flex justify-between items-center h-14 sm:h-16 md:h-20'>
       <div className='flex items-center space-x-1 group cursor-pointer'> 
        <div>
            <img src='./src/assets/logo.png' alt='codeflow'
            className='w-6 h-6 sm:w-8 sm:h-8'/>
        </div>
        <span className='text-lg sm:text-xl md:text-2xl font-medium'>
            <span className='text-white'>Code</span>
            <span className='text-yellow-400'>Flow</span>
        </span>
        </div>
        {/* Navlinks */}
        <div className='hidden md:flex items-center space-x-6 lg:space-x-8'>
            <a href='#features' className='text-grey-300 hover:tex-white text-sm lg:text-base'>Features</a>
            <a href='#pricing' className='text-grey-300 hover:tex-white text-sm lg:text-base'>Princing</a>
            <a href='#testimonials' className='text-grey-300 hover:tex-white text-sm lg:text-base'>Testinmonials</a>
        </div>
        <button className='md:hidden pd-2 text-gray-300 hover:text-white' onClick={()=>setMobileMenuIsOpen((prev)=> !prev)}>
           {
           MobileMenuIsOpen ? (<X className="w-5 h-5 sm:w-6 sm:h-6"/>) :(
            <Menu className="w-5 h-5 sm:w-6 sm:h-6"/>
            )} {/*used a hamburger menu from lucide react*/}
        </button>
 </div>
 </div>
  {MobileMenuIsOpen && 
<div className='md:hidden bg-slate-900/95 backdrop-blur-lg border-t border-slate-800 animate-in slide-in-from-top duration-300'>
    <div className='px-4 py-4 sm:py-6 space-y-3 sm:space-y-4'>
        <a href='#pricing' onClick={()=>setMobileMenuIsOpen(false)} className='block text-grey-300 hover:tex-white text-sm lg:text-base'>Princing</a>
        <a href='#features' onClick={()=>setMobileMenuIsOpen(false)}className='block text-grey-300 hover:tex-white text-sm lg:text-base'>Features</a>
        <a href='#testimonials'onClick={()=>setMobileMenuIsOpen(false)} className='block text-grey-300 hover:tex-white text-sm lg:text-base'>Testinmonials</a>
    </div>
</div>}
  </nav>
  )
}

export default Navbar