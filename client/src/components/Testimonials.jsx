import React from 'react'
import Title from './Title'
import { assets } from '../assets/assets'
import { motion } from 'motion/react'

const Testimonials = () => {
  const testimonials = [
    {  
      name: "Fadil Kushals",
      location: "Mabmaram",
      image: assets.testimonial_image_1,
      testimonial: "The booking process was smooth and the car was in excellent condition. Highly recommend!"
    },
    {  
      name: "Nahil Ep",
      location: "Mahe",
      image: assets.testimonial_image_2,
      testimonial: "Very professional service. The pickup and return process was quick and hassle-free."
    },
    {  
      name: "Safwan",
      location: "Kannur",
      image: assets.testimonial_image_1,
      testimonial: "Affordable prices and great customer support. I will definitely book again."
    },
  ]

  return (
    <div className="py-28 px-6 md:px-16 lg:px-24 xl:px-44">
      <Title 
        title="What our customers say" 
        subtitle="Discover why travelers trust us" 
      />

      <motion.div 
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-18"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut", staggerChildren: 0.2 }}
        viewport={{ once: true }}
      >
        {testimonials.map((testimonial, index) => (
          <motion.div 
            key={index} 
            className="bg-white p-6 rounded-xl shadow-lg hover:-translate-y-1 transition-all duration-500"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            <motion.div 
              className="flex items-center gap-3"
              initial={{ x: -30, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <img 
                className="w-12 h-12 rounded-full" 
                src={testimonial.image} 
                alt={testimonial.name} 
              />
              <div>
                <p className="font-playfair text-xl">{testimonial.name}</p>
                <p className="text-gray-500">{testimonial.location}</p>
              </div>
            </motion.div>

            <motion.div 
              className="flex items-center gap-1 mt-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: index * 0.3 }}
            >
              {Array(5).fill(0).map((_, i) => (
                <motion.img 
                  key={i} 
                  src={assets.star_icon} 
                  alt="star"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.3, delay: i * 0.1 }}
                />
              ))}
            </motion.div>

            <motion.p 
              className="text-gray-500 max-w-90 mt-4 font-light"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.3 }}
            >
              "{testimonial.testimonial}"
            </motion.p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}

export default Testimonials
