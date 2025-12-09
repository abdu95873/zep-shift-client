import React from "react";

const BeMerchant = () => {
  return (
    <section className="w-full  py-10 ">
      <div data-aos="zoom-in-up" className="max-w-6xl mx-auto px-4 ">
        <div className="bg-[#003C3C] text-white rounded-3xl p-10 flex flex-col md:flex-row items-center md:items-start justify-between relative overflow-hidden">
          {/* Background top wave (optional) */}
          <img
            src="/src/assets/be-a-merchant-bg.png"
            alt="bg-wave"
            className="absolute top-0 left-0 w-full opacity-30 pointer-events-none"
          />

          {/* Left Content */}
          <div className="relative z-10 max-w-xl space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold leading-snug">
              Merchant and Customer Satisfaction <br />
              is Our First Priority
            </h2>

            <p className=" text-sm md:text-base text-gray-200 leading-relaxed">
              We offer the lowest delivery charges with the highest value along
              with 100% safety of your product. Partner courier delivers your
              parcel in every corner of Bangladesh right on time.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mt-4">
              <button className="bg-[#B4FF4E] text-[#003C3C] px-6 py-2 rounded-full font-semibold hover:bg-lime-300 transition">
                Become a Merchant
              </button>
              <button className="border border-lime-300 text-lime-300 px-6 py-2 rounded-full font-semibold hover:bg-lime-300 hover:text-[#003C3C] transition">
                Earn with ZapShift Courier
              </button>
            </div>
          </div>

          {/* Right Illustration */}
          <div className=" mt-8 md:mt-0 relative z-10 w-3xl">
            <img
              src="/src/assets/location-merchant.png"
              alt="delivery boxes"
              className="w-72 md:w-80 object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeMerchant;
