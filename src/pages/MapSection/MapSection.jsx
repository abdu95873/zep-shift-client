import React, { useState } from "react";

const MapSection = () => {
    const [query, setQuery] = useState(""); // User input
    const [mapSrc, setMapSrc] = useState(
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4647362.801470294!2d87.70363300000001!3d23.685002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30adb92c8df8dfdd%3A0xaadc99375d27be27!2sBangladesh!5e0!3m2!1sen!2sbd!4v1700000000000!5m2!1sen!2sbd"
    );

    const handleSearch = () => {
        if (!query) return;
        const encodedQuery = encodeURIComponent(query);
        const newSrc = `https://www.google.com/maps/embed/v1/search?key=YOUR_API_KEY&q=${encodedQuery}`;
        setMapSrc(newSrc);
    };

    return (
        <section className="w-full py-16 bg-base-100">
            <div className="container mx-auto px-4 space-y-10">
                <h1 className="text-4xl font-bold text-center">
                    We are available in <span className="text-lime-500">64 districts</span>
                </h1>

                {/* Search Bar */}
                <div className="flex justify-center">
                    <div className="flex items-center gap-2 bg-white shadow-md px-4 py-3 rounded-full w-full max-w-lg">
                        <input
                            type="text"
                            className="outline-none w-full"
                            placeholder="Search here"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />
                        <button
                            onClick={handleSearch}
                            className="btn bg-lime-300 text-black rounded-full border-none hover:bg-lime-200 px-6"
                        >
                            Search
                        </button>
                    </div>
                </div>

                <hr className="border-gray-300" />

                <h2 className="text-2xl font-semibold">
                    We deliver almost all over Bangladesh
                </h2>

                <div className="flex justify-center">
                    <div className="rounded-xl overflow-hidden shadow-md w-full max-w-4xl">
                        <iframe
                            title="Bangladesh Map"
                            src={mapSrc}
                            width="100%"
                            height="400"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MapSection;
