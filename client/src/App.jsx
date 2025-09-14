import React, { useState } from 'react'
import Navbar from './components/Navbar'
import { Routes,Route,useLocation } from 'react-router-dom'
import Home from './pages/Home'
import CarDetails from './pages/CarDetails'
import Cars from './pages/Cars'
import Mybooking from './pages/Mybooking'
import Footer from './components/Footer'
import Layout from './pages/owner/Layout'
import Dashboard from './pages/owner/Dashboard'
import AddCar from './pages/owner/AddCar'
import ManageCars from './pages/owner/ManageCars'
import ManageBooking from './pages/owner/ManageBooking'
import Login from './components/Login'
import {Toaster } from 'react-hot-toast'
import { useAppContext } from './context/AppContext'


function App() {
  const {showLogin} = useAppContext()
  const { pathname } = useLocation()

  // hide Navbar only on /owner route
  const isOwnerPath = pathname.startsWith('/owner')

  return (
   
    <>
     <Toaster/>
    {showLogin && <Login />}
    
      {!isOwnerPath && <Navbar  />}
    <Routes>
  <Route path='/' element={<Home/>} />
  <Route path='/car-details/:id' element={<CarDetails/>} />
  <Route path='/cars' element={<Cars/>} />
  <Route path='/my-bookings' element={<Mybooking/>} />

  {/* Owner Layout with nested routes */}
  <Route path='/owner' element={<Layout/>}>
    <Route index element={<Dashboard/>} />   {/* /owner */}
    <Route path='add-car' element={<AddCar/>} />   {/* /owner/add-car */}
    <Route path='manage-cars' element={<ManageCars/>} /> {/* /owner/manage-car */}
    <Route path='manage-bookings' element={<ManageBooking/>} /> {/* /owner/manage-bookings */}
  </Route>
</Routes>

      {!isOwnerPath && <Footer/>}
     
    </>
  )
}

export default App