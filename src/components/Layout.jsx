import React from 'react'
import Header from './Header'
import { Outlet } from 'react-router-dom'
import Footer from './Footer'
import { Home } from 'lucide-react'
import Hero from './Hero'

const Layout = () => {
  return (
    <>
    
    <Header/>

    <Outlet/>
    {/* <Hero/> */}

    <Footer/>
    
    
    
    </>
  )
}

export default Layout