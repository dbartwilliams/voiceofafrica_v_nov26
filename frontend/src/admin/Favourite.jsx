import React from 'react'
import BlogCard from '../pages/BlogCard'
import  HeroSpring from "../assets/Hero_Summer.jpg";
import  HeroFestive from "../assets/Hero_Festive.webp";

  const data = [
        {
          img: HeroSpring,
          title: "Whispering Pines",
          body: "A quiet grove where the wind carries secrets only the oldest trees remember."
        },
        {
          img: HeroFestive,
          title: "Neon Midnight",
          body: "City lights blur into streaks while the subway hums a song for sleepless souls."
        },

      ];


  const  Favourite = () => {
  return (
    <div className=''>
    <h1 className='text-xl font-semibold mb-4'>Favourite Blogs</h1>

    <div className='flex flex-col gap-8 lg:gap-4'>
        {data &&
          data.map((items, i) => (

            <div key={i} className='flex flex-col lg:flex-row gap-2 lg:gap-4'>
                <BlogCard items={items}/> 
            </div>
       ))}
    </div>
</div>
  )
}

export default Favourite


