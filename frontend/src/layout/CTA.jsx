import React from 'react';
import Search from './Search';
import Image from "../components/Image";
import { getBlogImagePath } from '../util/imageKitHelper';

const CTA = () => {

  return (
    <section className="w-full overflow-x-hidden py-16 mt-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
      
        {/* Glass Container */}
        <div className="mx-auto w-full backdrop-blur-lg bg-linear-to-br from-gray-900/20 to-gray-800/20 rounded-md shadow-xl p-6 sm:p-8 md:p-12">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-10">
            
            {/* Text Content (LEFT) */}
            <div className="w-full lg:w-1/2 text-center lg:text-left">
              <h1 className="text-3xl sm:text-4xl md:text-4xl font-bold text-[#5eeccc] hover:text-[#1be415] mb-4 sm:mb-6">
                African Voices of A New Generation
              </h1>

              <p className="text-base sm:text-lg text-gray-300 mb-6">
                The | New African Generation "Brutally Outspoken and loud"
              </p>

              {/* Search Bar */}
              <div className="relative w-full mb-6">
                <Search />
              </div>

              <p className="mt-6 text-sm leading-7 text-dark-light md:text-center md:text-base lg:text-left">
              <span className="tracking-[.4em] italic text-[#B3BAC5] md:not-italic md:font-normal md:text-dark-light">
                Contributors Welcome | Please contact us at support@voiceofafrica.co.uk
              </span>{" "}
            </p>
            </div>

            {/* Image (RIGHT — hidden on small screens) */}
            <div className="hidden lg:block w-full lg:w-1/2 overflow-hidden rounded-xl">
            <Image
                  src={getBlogImagePath("heroImg2.jpg")}
                  alt="title"
                  className="w-full max-w-full h-auto object-cover"
                />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default CTA;