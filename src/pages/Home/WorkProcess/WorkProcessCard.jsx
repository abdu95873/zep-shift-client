import React from "react";

const WorkProcessCard = ({ workList }) => {
    const{icon, title, description} = workList;
  return (
    <div className="card bg-base-100 shadow-md p-6 hover:shadow-xl ">

      <div className="mb-4">
        <img src={icon} alt={title} className="w-14 h-14  object-contain" />
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  );
};

export default WorkProcessCard;
