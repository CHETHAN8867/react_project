import React from 'react'
import { Route,Routes } from 'react-router-dom'
import Home from './pages/Home';
import ContactUs from './pages/ContactUs';
import About from './pages/About';
import Navbar from './components/Navbar';
const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<ContactUs/>}/>

      </Routes>
    
    </div>
  )
}

export default App
