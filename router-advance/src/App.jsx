import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home';
import About from './pages/About';
import Product from './pages/Product';
import Course from './pages/Course';
import Page404 from './pages/Page404';
import Men from './pages/Men';
import Women from './pages/Women'
import Navbar2 from './components/Navbar2';
const App = () => {
  return (
    <div>
      <Navbar/>
      <Navbar2/>
      <div className='flex absolute right-1/2 top-1/2'>
        <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/course' element={<Course/>}/>
        <Route path='/product' element={<Product/>}/>
        <Route path='/product/men' element={<Men/>}/>
       <Route path='/product/women' element={<Women/>}/>

        <Route path='*' element={<Page404/>}/>
       

      </Routes>
      </div>
    </div>
  )
}

export default App
