import React from "react";
import ServiceCard from "./ServiceCard";
import { FaTruck, FaGlobe, FaBoxes, FaMoneyBillWave, FaBuilding, FaUndoAlt } from "react-icons/fa";

const servicesData = [
  {
    icon: <FaTruck />,
    title: "Express & Standard Delivery",
    description:
      "We deliver parcels within 24–72 hours in Dhaka, Chittagong, Sylhet, Khulna, and Rajshahi. Express delivery available in Dhaka within 4–6 hours from pick-up to drop-off.",
  },
  {
    icon: <FaGlobe />,
    title: "Nationwide Delivery",
    description:
      "We deliver parcels nationwide with home delivery in every district, ensuring your products reach customers within 48–72 hours.",
  },
  {
    icon: <FaBoxes />,
    title: "Fulfillment Solution",
    description:
      "We also offer customized service with inventory management support, online order processing, packaging, and after sales support.",
  },
  {
    icon: <FaMoneyBillWave />,
    title: "Cash on Home Delivery",
    description:
      "100% cash on delivery anywhere in Bangladesh with guaranteed safety of your product.",
  },
  {
    icon: <FaBuilding />,
    title: "Corporate Service / Contract In Logistics",
    description:
      "Customized corporate services which includes warehouse and inventory management support.",
  },
  {
    icon: <FaUndoAlt />,
    title: "Parcel Return",
    description:
      "Through our reverse logistics facility we allow end customers to return or exchange their products with online business merchants.",
  },
];

const Services = () => {
  return (
<div className="container mx-auto rounded-3xl px-20 py-12" style={{ backgroundColor: "#03373D" }}>
      {/* Our Services Section */}
      <section id="services" className="my-12">
        <h2 className="text-3xl font-bold text-center mb-4 text-white">Our Services</h2>
        <p className="text-center text-gray-300 mb-8">
          We provide a comprehensive range of logistics solutions to meet your delivery 
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((service, index) => (
            <ServiceCard
              key={index}
              service={service}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Services;
