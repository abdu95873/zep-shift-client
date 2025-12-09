import React from "react";



const BenefitsFeatureSection=()=> {
  const features = [
    {
      title: "Live Parcel Tracking",
      desc: "Stay updated in real-time with our live parcel tracking feature. From pick-up to delivery, monitor your shipment’s journey and get instant status updates for complete peace of mind.",
      img: "/src/assets/live-tracking.png",
    },
    {
      title: "100% Safe Delivery",
      desc: "We ensure your parcels are handled with the utmost care and delivered securely to their destination. Our reliable process guarantees safe and damage-free delivery every time.",
      img: "/src/assets/safe-delivery.png",
    },
    {
      title: "24/7 Call Center Support",
      desc: "Our dedicated support team is available around the clock to assist you with any questions, updates, or delivery concerns—anytime you need us.",
      img: "/src/assets/safe-delivery.png",
    },
  ];

  return (
    <section className="w-full py-8">
      {/* top dotted line */}
      <div className="max-w-6xl mx-auto px-4 my-14">
        <hr className="border-t-2 border-dotted border-gray-300 my-6" />
      </div>

      <div className="max-w-6xl mx-auto px-4 space-y-6">
        {features.map((item, idx) => (
          <article
            key={idx}
            className="bg-white rounded-xl shadow-sm border p-6 flex flex-col md:flex-row items-center gap-6 hover:shadow-md transition-all"
          >
            {/* left image */}
            <div className="flex-shrink-0 w-full md:w-36 flex justify-center md:justify-start">
              <img
                src={item.img}
                alt={item.title}
                className="w-36 h-auto object-contain"
              />
            </div>

            {/* vertical dotted separator - visible on md+ */}
            <div className="hidden md:block h-28 border-l-2 border-dotted border-gray-300" />

            {/* content */}
            <div className="flex-1">
              <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
                {item.title}
              </h3>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* bottom dotted line */}
      <div className="max-w-6xl mx-auto px-4 my-14">
        <hr className="border-t-2 border-dotted border-gray-300 my-6" />
      </div>
    </section>
  );
}
export default BenefitsFeatureSection;