import React from "react";
import ClientLogoMarquee from "./ClientLogoMarquee";
import logo1 from '../../../assets/brands/amazon.png'
import logo2 from '../../../assets/brands/amazon_vector.png'
import logo3 from '../../../assets/brands/casio.png'
import logo4 from '../../../assets/brands/moonstar.png'
import logo5 from '../../../assets/brands/randstad.png'
import logo6 from '../../../assets/brands/star.png'
import logo7 from '../../../assets/brands/start_people.png'


const clientLogos = [logo1,logo2,logo3,logo4,logo5,logo6,logo7];

const ClientLogos = () => {
  return (
    <section className="py-16">
      <h2 className="text-2xl font-bold text-center mb-12">We've helped thousands of sales teams</h2>
     

      <ClientLogoMarquee logos={clientLogos} />
    </section>
  );
};

export default ClientLogos;
