import React, { useState } from "react";

const AboutUs = () => {
    const [activeTab, setActiveTab] = useState("Story");

    const tabs = ["Story", "Mission", "Success", "Team & Others"];

    const content = {
        Story: `We started with a simple promise — to make parcel delivery fast, reliable, and stress-free. 
    Over the years, our commitment to real-time tracking, efficient logistics, and customer-first service 
    has made us a trusted partner for thousands. Whether it's a personal gift or a time-sensitive business 
    delivery, we ensure it reaches its destination — on time, every time.`,
        Mission: `Our mission is to provide seamless, real-time parcel tracking and fast delivery services while 
    ensuring complete customer satisfaction and reliability in every shipment.`,
        Success: `Thousands of happy customers trust us for their parcel delivery needs. Our success is measured 
    by timely deliveries, customer satisfaction, and the efficiency of our logistics network.`,
        "Team & Others": `Our team consists of dedicated professionals committed to making every delivery hassle-free. 
    We continuously innovate to enhance service quality and operational efficiency.`,
    };

    return (
        <section className="bg-white py-12 my-12 rounded-3xl px-4">
            <div className="max-w-5xl mx-auto">
                <h2 className="text-3xl font-semibold text-gray-900 mb-2">About Us</h2>
                <p className="text-gray-500 mb-6">
                    Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle.
                    From personal packages to business shipments — we deliver on time, every time.
                </p>

                {/* Tabs */}
                <div className="flex space-x-6 border-b border-gray-200 my-12">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`pb-2 font-medium ${activeTab === tab
                                ? "text-green-700 border-b-2 border-green-700"
                                : "text-gray-500 hover:text-green-700"
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Content */}
                <div className="text-gray-700 leading-relaxed">
                    {content[activeTab]}
                </div>
            </div>
        </section>
    );
};

export default AboutUs;
