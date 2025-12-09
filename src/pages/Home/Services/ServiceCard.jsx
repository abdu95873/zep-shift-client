import React from "react";

const ServiceCard = ({ service }) => {
  const { icon: Icon, title, description } = service;
  console.log(service);
  return (
    <div className="card bg-base-100 shadow-md p-6 hover:shadow-xl hover:bg-lime-300 transition-all duration-300 text-center items-center">
      <div className="text-4xl mb-4 text-primary">{Icon}</div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  );
};

export default ServiceCard;
