import React from "react";
import { FaTruck, FaGlobe, FaBoxes, FaMoneyBillWave, FaBuilding, FaUndoAlt } from "react-icons/fa";
import WorkProcessCard from "./WorkProcessCard";
import bookingIcon from "../../../assets/bookingIcon.png";


const workListData = [
  {
       icon: bookingIcon,
      title: "Booking Pick & Drop",
      description:
   "From personal packages to business shipments — we deliver on time, every time.",  },
    {
       icon: bookingIcon,
      title: "Cash On Delivery",
      description:
   "From personal packages to business shipments — we deliver on time, every time.",  },
    {
      icon: bookingIcon,
      title: "Delivery Hub",
      description:
   "From personal packages to business shipments — we deliver on time, every time.",
    },
    {
       icon: bookingIcon,
      title: "Booking SME & Corporate",
      description:
        "From personal packages to business shipments — we deliver on time, every time.",
    },
];

const WorkProcessSection = () => {
  return (
    <div className="container mx-auto px-16 py-12">
      {/* Our Services Section */}
      <section className="my-12">
        <h2 className="text-3xl font-bold mb-4">How it works</h2>
        

        <div className=" grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
          {workListData.map((work, index) => (
            <WorkProcessCard
              key={index}
              workList={work}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default WorkProcessSection;
