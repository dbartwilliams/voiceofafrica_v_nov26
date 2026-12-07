import React, { useEffect, useState } from 'react';
import Search from './Search';
import HeroImg7 from '../assets/HeroImg7.webp';

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) =>
      setMousePosition({ x: e.clientX, y: e.clientY });

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove); // ← fixed
  }, []);

  return (
    <section className="w-full overflow-x-hidden py-4 mt-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Glass container */}
        <div className="mx-auto w-full backdrop-blur-lg bg-linear-to-br from-gray-900/20 to-gray-800/20 rounded-md shadow-xl p-6 sm:p-8 md:p-12 relative">

          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-10">
            {/* Mouse-tracker gradient */}
            <div
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{
                background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(59,130,246,.15), transparent 40%)`,
              }}
            />

            {/* Decorative orbs */}
            <div className="absolute top-20  left-4  sm:left-10  w-48 sm:w-72 h-48 sm:h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-20 right-4 sm:right-10 w-64 sm:w-96 h-64 sm:h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000" />

            {/* LEFT: text + search + categories */}
            <div className="w-full lg:w-1/2 text-center lg:text-left">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#5eeccc] hover:text-[#1be415] mb-4 sm:mb-6">
                African Voices of A New Generation
              </h1>

              <p className="text-base sm:text-lg text-gray-300 mb-6">
              Welcome to Voice of Africa – a blog app dedicated to encouraging African self-reflection, motivation, unity and progress. It is a platform for ideas, conversations and perspectives that challenge us to think critically about ourselves, our societies and the future of our great continent. Voice of Africa is an invitation to think, question, debate and contribute.
              </p>

              <div className="relative w-full mb-6">
                <Search />
              </div>

            </div>

            {/* RIGHT: image (hidden < lg) */}
            <div className="hidden lg:block w-full lg:w-1/2 overflow-hidden rounded">
              <img
                src={HeroImg7}
                alt="Hero"
                className="w-full max-w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;