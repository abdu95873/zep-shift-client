import React from "react";
import Marquee from "react-fast-marquee";

const ClientLogoMarquee = ({ logos }) => {
  return (
    <Marquee
      speed={40}           // sliding speed
      pauseOnHover={true}  // pause when mouse hover
      gradient={false}     // disable fade gradient
    >
      <div className="flex gap-24 items-center">
        {logos.map((logo, index) => (
          <img
            key={index}
            src={logo}
            alt="Client Logo"
            className="h-6 w-auto opacity-70 hover:opacity-100 transition"
          />
        ))}
      </div>
    </Marquee>
  );
};

export default ClientLogoMarquee;
