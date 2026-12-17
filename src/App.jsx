import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Services from './pages/Services'
import Contact from './pages/Contact'
import About from './pages/About'
import Login from './pages/EmployerLogin'
import Signup from './pages/EmployerSignup'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import LoginSeekers from './pages/SeekersLogin'
import SinupSeekers from './pages/SeekersSignup'
const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/services' element={<Services />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/about' element={<About />} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/signupseekers' element={<SinupSeekers />} />
        <Route path='/loginseekers' element={<LoginSeekers/>} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App