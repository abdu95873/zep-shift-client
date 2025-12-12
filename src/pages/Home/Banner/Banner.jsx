import React from 'react';
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import bannerImage01 from '../../../assets/banner/banner1.png'
import bannerImage02 from '../../../assets/banner/banner2.png'
import bannerImage03 from '../../../assets/banner/banner3.png'
import { Carousel } from 'react-responsive-carousel';
import { Link } from 'react-router';
const Banner = () => {
  return (
    <div className="relative my-6">
      <Carousel
        autoPlay={true}
        showThumbs={false}
        showIndicators={false}
        showStatus={false}
      >
        <div>
          <img src={bannerImage01} />
        </div>
        <div>
          <img src={bannerImage02} />
        </div>
        <div>
          <img src={bannerImage03} />
        </div>
      </Carousel>

      {/* Buttons on top */}
      <div className="text-center mt-10 flex justify-center items-center "></div>
      <Link to="/trackConsignment" className=" absolute bottom-20 left-18  transform -translate-y-1/2 bg-lime-300 p-4 rounded-full shadow-md hover:bg-gray-200 btn">
        Track Your Parcel
      </Link>
      <Link className="absolute bottom-20 left-53 transform -translate-y-1/2 w-10 h-10 text-3xl text-[#8EC634] text-center rounded-full bg-black hover:bg-gray-800 transition">
        ↗
      </Link>
      <Link to="/beARider" className="absolute bottom-20 left-65 transform -translate-y-1/2 bg-white p-4 rounded-xl shadow-md hover:bg-gray-200 btn">
        Be A Rider
      </Link>
    </div>
  );
};

export default Banner;