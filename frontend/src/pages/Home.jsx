import React from 'react'
import Hero from '../layout/Hero';
import HomeCat from '../pages/HomeCat'
import AllBlogs from './AllBlogs'


const Home = () => {
    return (
        <div>
          <Hero />
          <HomeCat/>
          <AllBlogs />
        </div>
      )
    }

export default Home


