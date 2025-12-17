import React from "react";

const cards = [
    {
        title: "UI/UX Design",
        description:
            "UI/UX Design, App Design, Website Design, Dashboard Design, Wireframing & Prototyping, Interaction Design, and Product Design.",
        bg: "bg-[#B8DBFF]",
        image: "https://cdn.prod.website-files.com/672a72b52eb5f37692d645a9/679a9c4888217669122eebaf_3d41798d228903d42862a148dd56aeb1_Project%20Cards%20%2810%29%20%281%29.avif",
    },
    {
        title: "Web Development",
        description:
            "Frontend Development, Backend Development, Full Stack Solutions, Mobile App Development, Custom Web Applications, API Integration.",
        bg: "bg-[#FFB8B0]",
        image: "https://cdn.prod.website-files.com/672a72b52eb5f37692d645a9/67ac78087a5b72120cc3e5db_d1a5f14e5e5fc69f2dbac575600f06f4_Project%20Cards-6.avif",
    },
    {
        title: "FinTech Solutions",
        description:
            "Secure digital finance platforms with payment systems, analytics, and scalable architecture.",
        bg: "bg-[#C9FFF7]",
        image: "https://cdn.prod.website-files.com/672a72b52eb5f37692d645a9/67ac78084947770a14f1eb7c_d1cec41f22346c1c941376236623384b_Project%20Cards.avif",
    },
    {
        title: "UI/UX Design",
        description:
            "UI/UX Design, App Design, Website Design, Dashboard Design, Wireframing & Prototyping, Interaction Design, and Product Design.",
        bg: "bg-[#B8DBFF]",
        image: "https://cdn.prod.website-files.com/672a72b52eb5f37692d645a9/679a9c4888217669122eebaf_3d41798d228903d42862a148dd56aeb1_Project%20Cards%20%2810%29%20%281%29.avif",
    },
    {
        title: "Web Development",
        description:
            "Frontend Development, Backend Development, Full Stack Solutions, Mobile App Development, Custom Web Applications, API Integration.",
        bg: "bg-[#FFB8B0]",
        image: "https://cdn.prod.website-files.com/672a72b52eb5f37692d645a9/67ac78084947770a14f1eb7c_d1cec41f22346c1c941376236623384b_Project%20Cards.avif",
    },
    {
        title: "FinTech Solutions",
        description:
            "Secure digital finance platforms with payment systems, analytics, and scalable architecture.",
        bg: "bg-[#C9FFF7]",
        image: "https://cdn.prod.website-files.com/672a72b52eb5f37692d645a9/679a9c4888217669122eebaf_3d41798d228903d42862a148dd56aeb1_Project%20Cards%20%2810%29%20%281%29.avif",
    },
];

export default function DualStickyCards() {
    return (
        <section className="relative px-6 py-32 text-white">

            <div className="mx-auto max-w-7xl min-h-[250vh] grid grid-cols-1 lg:grid-cols-3 gap-10">

                {/* LEFT SIDE — ONE CARD AT A TIME */}
                <div className="relative"

                >
                    {cards.map((card, index) => (
                        <div key={index} className="relative h-[80vh] mb-50">
                            <div
                                className={`sticky top-30 h-10vh] rounded-3xl flex items-center justify-center
                  transition-all duration-700 ease-in-out transform hover:scale-[1.02]`}
                            >
                                <div className="py-10 text-black space-y-6 transition-opacity duration-700 ease-in-out">

                                    <h3 className="text-5xl font-bold">{card.title}</h3>
                                    <p className="text-lg max-w-md">{card.description}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* RIGHT SIDE — ALL CARDS */}
                <div className="relative">
                    {cards.map((card, index) => (
                        <div key={index} className="relative h-[80vh] mb-50">
                            <div
                                className={`sticky top-30 h-[45vh] rounded-3xl flex items-center justify-center
                  transition-all duration-700 ease-in-out transform hover:scale-[1.01]`}
                            >
                                <img
                                    src={card.image}
                                    alt={card.title}
                                    className="rounded-2xl shadow-2xl transition-transform duration-700 ease-in-out"

                                />
                            </div>
                        </div>
                    ))}
                </div>

                <div className="relative mt-30">
                    {cards.map((card, index) => (
                        <div key={index} className="relative h-[80vh] mb-50">
                            <div
                                className={`sticky top-65 h-[45vh] rounded-3xl flex items-center justify-center
                  transition-all duration-700 ease-in-out transform hover:scale-[1.01]`}
                            >
                                <img
                                    src={card.image}
                                    alt={card.title}
                                    className="rounded-2xl shadow-2xl transition-transform duration-700 ease-in-out"

                                />
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}




