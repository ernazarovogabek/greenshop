import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Cards from './components/Cards'
import Blog from  './components/Blog'
import Banner from './components/Banner'

const App = () => {
  return (
   <>
   <Routes>
   <Route path='/' element={<Layout/>}>
   
   
   <Route path='cards' element={<Cards/>} />
   
   
   <Route path='banner' element={<Banner/>} />
   <Route path='blog' element={<Blog/>} />
   
   </Route>
   </Routes>
   
   
   </>
  )
}

export default App










































//https://69171cada7a34288a27f9293.mockapi.io/apis/bmw