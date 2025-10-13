import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './pages/Navbar'
import Home from './components/Home'
import Buy from './components/Buy'
import Contacts from './components/Contacts'
import Instruct from './components/Instruct'
import Dashboard from './pages/Dashboard'
import './App.css'

function App() {

  return (
    <>
    <Navbar />
     <Routes>
       <Route path='/' element={<Dashboard />} />
       <Route path='/home' element={<Home />} />
       <Route path='/buy' element={<Buy />} />
       <Route path='/instruct' element={<Instruct />} />
       <Route path='/contact' element={<Contacts />} />
     </Routes>
    </>
  )
}

export default App
