import React from 'react'
import BlogCard from '../pages/BlogCard'
import  HeroSpring from "../assets/Hero_Summer.jpg";
import  HeroFestive from "../assets/Hero_Festive.webp";
import  HeroJanuary from "../assets/Hero_january.jpg";
import  HeroEaster from "../assets/Hero_Easter.webp";
import  HeroSummer from "../assets/Hero_Summer.jpg";
import  SkinTone from "../assets/skin_tone23.jpg";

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
        {
          img: HeroJanuary,
          title: "Paper Boat Dreams",
          body: "Childhood fleets sail across puddle oceans, defending couch-cushion kingdoms."
        },
        {
          img: HeroEaster,
          title: "Galactic Bakery",
          body: "Zero-gravity doughnuts orbit a coffee cup blacker than a moonless sky."
        },
        {
          img: HeroSummer,
          title: "Clockmaker’s Regret",
          body: "He fixed every second hand except the one that counted how long she’d been gone."
        },
        {
          img: SkinTone,
          title: "Desert Snow",
          body: "Impossible flakes land on cracked earth, melting into rumors no meteorologist believes."
        },
      ];

  const  Liked = () => {
  return (
    <div className=''>
    <h1 className='text-xl font-semibold mb-4'> Liked Blogs</h1>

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

export default Liked