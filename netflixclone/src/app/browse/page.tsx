import React from 'react'
import Header from '../components/HomePage/Hero'
import Hero from '../components/HomePage/Header'
import MoviesRow2 from '../components/HomePage/MoviesRow2'
import MoviesRow1 from '../components/HomePage/MoviesRow1'
import MoviesRow3 from '../components/HomePage/MoviesRow3'
import Footer from '../components/HomePage/Footer'

export default function page() {
  return (
    <div className='bg-black'>
    
      <Header />
      <Hero />
      <MoviesRow2 />
      <div className='mt-20'>
        <MoviesRow1 />
      </div>
      <div className='mt-20'>
        <MoviesRow3 />
      </div>
      <Footer />
    </div>
  )
}