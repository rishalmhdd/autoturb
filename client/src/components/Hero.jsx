import React, { useState } from 'react'
import { assets, cityList } from '../assets/assets'
import { useAppContext } from '../context/AppContext'
import { motion } from 'motion/react'

const Hero = () => {
  const [pickupLocation, setPickupLocation] = useState('')
  const {pickupDate,setPickupDate,returnDate,setReturnDate,navigate}=useAppContext()

  const handleSearch=(e) =>{
    e.preventDefault()
    navigate('/cars?pickupLocation='+pickupLocation+'&pickupDate='+pickupDate + '&returnDate' + returnDate)
  }

  return (
    <motion.div initial={{y:50, opacity: 0}} animate={{y:0, opacity:1 }} transition={{duration :0.8 , delay: 0.2}}
     className='h-screen flex flex-col items-center justify-center gap-14 bg-light text-center'>
      <motion.h1 initial={{y:50, opacity:0}} animate={{y:0,opacity:1}} transition={{duration: 0.8 , delay : 0.2}}
      className='text-4xl md:text-5xl font-semibold'>Cars for Rent</motion.h1>

      {/* White curved form container */}
      <motion.form initial={{scale: 0.95 ,opacity:0, y:5}} animate={{scale:1, y:0 ,opacity:1}} transition={{duration: 0.6 , delay: 0.4 }}
      onSubmit={handleSearch}
        action=""
        className='flex flex-col md:flex-row items-center justify-between gap-4
        p-6 rounded-full w-full max-w-3xl bg-white shadow-[0px_8px_20px_rgba(0,0,0,0.1)]'
      >
        {/* Pickup Location */}
        <div className='flex flex-col items-start gap-1'>
          <select
            value={pickupLocation}
            onChange={(e) => setPickupLocation(e.target.value)}
            required
            className='px-3 py-2 border border-gray-300 rounded-md text-sm text-gray-700 outline-none focus:ring-2 focus:ring-primary'
          >
            <option value="">Pickup Location</option>
            {cityList.map((city) => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>

        {/* Pickup Date */}
        <div className='flex flex-col items-start gap-1'>
          <input
          value={pickupDate}
          onChange={e=>setPickupDate(e.target.value)}
            type="date"
            id="pickup-date"
            min={new Date().toISOString().split('T')[0]}
            className='px-3 py-2 border border-gray-300 rounded-md text-sm text-gray-700 outline-none focus:ring-2 focus:ring-primary'
            required
          />
        </div>

        {/* Return Date */}
        <div className='flex flex-col items-start gap-1'>
          <input
            type="date"
            value={returnDate}
            onChange={e=>setReturnDate(e.target.value)}
            id="return-date"
            className='px-3 py-2 border border-gray-300 rounded-md text-sm text-gray-700 outline-none focus:ring-2 focus:ring-primary'
            required
          />
        </div>

        {/* Search Button */}
        <motion.button whileHover={{scale: 1.05}} whileTap={{scale: 0.95}} 
          type="submit"
          className='flex items-center justify-center gap-1 px-6 py-3
          bg-primary hover:bg-primary-dark text-white rounded-full cursor-pointer'
        >
          <img src={assets.search_icon} alt="search" className='brightness-300 w-4 h-4' />
          Search
        </motion.button>
      </motion.form>

      <motion.img initial={{y:100 , opacity: 0}} animate={{y:0, opacity :1}} transition={{duration: 0.8 , delay : 0.6}}
       src={assets.main_car} alt="car" className='max-h-72' />
    </motion.div>
  )
}

export default Hero
