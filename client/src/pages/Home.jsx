import React from 'react'
import Hero from '../components/Hero'
import FeaturedDestination from '../components/FeaturedDestination'
import Offers from '../components/Offers'
import Testimonials from '../components/Testimonials'
import Newsletter from '../components/Newsletter'

const Home = () => {
  return (
    <>
        <Hero />
        <FeaturedDestination />
        <Offers />
        <Testimonials />
        <Newsletter />
    </>
  )
}

export default Home