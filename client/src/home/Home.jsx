import Footer from '@/components/Footer'
import Navebar from '@/components/Navebar'
import React from 'react'
import { Outlet } from 'react-router-dom'

const Home = () => {
  return (
    <div className='flex flex-col min-h-screen m-2 md:m-0'>
        <header>
            <Navebar/>
        </header>
        <div className='flex-1 bg-[#edf0f6]/95 dark:border-slate-800 dark:bg-slate-950/95 '>
            <Outlet/>
        </div>
        <footer>
            <Footer/>
        </footer>
    </div>
  )
}

export default Home