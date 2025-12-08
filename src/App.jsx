import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Cards from './components/Cards'
import Blog from  './components/Blog'
import Banner from './components/Banner'
import Hero from './components/Hero'
import LikePage from './page/LikePage'
import Blogpage from './page/Blogpage'

const App = () => {
  return (
   <>
   <Routes>
   <Route path='/' element={<Layout/>}>
    <Route index element={<Hero/>} /> 
   
   <Route path='cards' element={<Cards/>} />
   
   
   <Route path='banner' element={<Banner/>} />
   <Route path='/blog' element={<Blog/>} />









   <Route path='/likepage' element={<LikePage/>} />
   <Route path='/blog/:id' element={<Blogpage/>} />
   
   </Route>
   </Routes>
   
   
   </>
  )
}

export default App










































//https://69171cada7a34288a27f9293.mockapi.io/apis/bmw