import React from 'react'
import Hero from '../layout/Hero';
import HomeCat from '../pages/HomeCat'
import AllBlogs from './AllBlogs'


const Home = () => {
    return (
        <div>
          {/* <Navbar /> // moved to mainlayout */} 
          <Hero />
          <HomeCat/>
          <AllBlogs />
          {/* <CTA /> // moved to mainlayout */}
          {/* <Footer/> // moved to mainlayout */}
        </div>
      )
    }

export default Home


