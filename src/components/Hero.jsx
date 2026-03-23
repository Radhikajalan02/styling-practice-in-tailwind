import { ChevronDown } from 'lucide-react';
import React from 'react'
import {useState} from 'react'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import {nightOwl} from 'react-syntax-highlighter/dist/esm/styles/prism';

import { codeExamples } from '../data/CodeExample';

const Hero = () => {
  const [activeTab,setActiveTab]=useState("App.jsx");
  
  return (
    <section className='relative min-h-screen flex items-center justify -center pt-16 am:pt-20 px-4 sm:px6 lg:px-8 overflow-hidden'> <div className='absolute'/>
    
    <div className='relative order-2 w-full'>
      <div className='relative bg-white/5 backdrop-blur-xl rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-2xl border border-white/10'>
      <div className='bg-gradient-to-br from-gray-900/20 to-gray-800/20 backdrop-blur-sm rounded-lg overflow-hidden h-[280px] sm:w-[350px]  lh:h-[450px] border border-white/5'>
        {/* IDE HEADER */}
        <div className='fex items-center justify-between px-3 sm:px-4 py-2 sm:py-3 bg=white/5 backdrop-blur-sm border-white/10'></div>
        <div className='flex items-center space-x-1 sm:space-x-2 '>
          <div className='w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-red-500'/>
          <div className='w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-yellow-500'/>
          <div className='w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-green-500'/>
           <span className='text-xs sm:text-sm text-gray-300'>Codeflow AI</span>
        </div>
        <div className='p-3 sm:p-4 relative h-full '>
        {/* file tabs */}
        <div className='flex space-x-1 sm:spcae-x-2 mb-3 sm:m-4 overflow-x-auto '>
          <button onClick={()=>setActiveTab("App.jsx")} className={`px-3 py-2 backdrop-blur-sm text-xs lg:text-sm rounded-t-lg border ${activeTab === "App.jsx"? "bg-blue-500/30 text-white border-blue-400/20":"bg-white/5  text-gray-300 border-white/10 hover:bg-white/10"} transition-all duration-200 whitespace-nowrap`}>App.jsx</button>
          <button onClick={()=>setActiveTab("Hero.jsx")} className={`px-3 py-2 backdrop-blur-sm text-xs lg:text-sm rounded-t-lg border ${activeTab === "Hero.jsx"? "bg-blue-500/30 text-white border-blue-400/20":"bg-white/5  text-gray-300 border-white/10 hover:bg-white/10"} transition-all duration-200 whitespace-nowrap`}>Hero.jsx</button>
          <button onClick={()=>setActiveTab("Navbar.jsx")} className={`px-3 py-2 backdrop-blur-sm text-xs lg:text-sm rounded-t-lg border ${activeTab === "Navbar.jsx"? "bg-blue-500/30 text-white border-blue-400/20":"bg-white/5  text-gray-300 border-white/10 hover:bg-white/10"} transition-all duration-200 whitespace-nowrap`}>Navbar.jsx</button>
        </div>
        {/* code content */}
        <div className='relative overflow-hidden flex-'>
          <SyntaxHighlighter language="javascript" style={nightOwl}>
            {codeExamples[activeTab]}
          </SyntaxHighlighter>

        </div>
      </div>

      
      </div>
    </div>
    </div>
    </section>
  )
}

export default Hero