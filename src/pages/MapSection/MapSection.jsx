import React, { useRef, useState } from "react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useLoaderData } from "react-router";

// Fix default Marker icons
import L from "leaflet";
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
    iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const MapSection = () => {
    const serviceCenters = useLoaderData();
    const mapRef = useRef(null);

    const [query, setQuery] = useState("");

    const defaultCenter = [23.685, 90.356];
    const defaultZoom = 7;

    // Prevent errors if data is not loaded yet
    if (!Array.isArray(serviceCenters)) return <p>Loading...</p>;

    const handleSearch = () => {
        if (!query) return;

        const lower = query.toLowerCase();
        const district = serviceCenters.find((c) =>
            c.district.toLowerCase().includes(lower)
        );

        if (district) {
            const coord = [district.latitude, district.longitude];
            mapRef.current.flyTo(coord, 13);
        } else {
            alert("District not found!");
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === "Enter") {
            handleSearch();
        }
    };

    const handleCancel = () => {
        setQuery("");
        mapRef.current.flyTo(defaultCenter, defaultZoom);
    };

    return (
        <section className="w-full py-16 bg-base-100">
            <div className="container mx-auto px-4 space-y-10">

                {/* Heading */}
                <h1 className="text-4xl font-bold text-center">
                    We are available in 64 districts
                </h1>

                {/* Search UI */}
                <div className="flex justify-center">
                    <div className="flex items-center gap-2 bg-white shadow-md px-4 py-3 rounded-full w-full max-w-lg relative">
                        <input
                            type="text"
                            className="outline-none w-full pr-6"
                            placeholder="Search by district name"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onKeyDown={handleKeyPress}   // Enter support
                        />

                        {/* Small X Clear Button */}
                        {query && (
                            <button
                                onClick={handleCancel}
                                className="absolute right-32 rounded-full btn btn-ghost"
                            >
                                x
                            </button>
                        )}

                        {/* Search Button */}
                        <button
                            onClick={handleSearch}
                            className="btn bg-lime-300 text-black rounded-full border-none hover:bg-lime-200 px-6"
                        >
                            Search
                        </button>
                    </div>
                </div>



                <hr className="border-gray-300" />

                {/* Map */}
                <div className="flex justify-center">
                    <div className="rounded-xl overflow-hidden shadow-md w-full max-w-5xl h-[500px]">
                        <MapContainer
                            center={defaultCenter}
                            zoom={defaultZoom}
                            ref={mapRef}
                            style={{ height: "100%", width: "100%" }}
                        >
                            <TileLayer
                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                attribution="&copy; OpenStreetMap contributors"
                            />

                            {serviceCenters.map((center, i) => (
                                <Marker
                                    key={i}
                                    position={[center.latitude, center.longitude]}
                                >
                                    <Popup>
                                        <strong>{center.district}</strong> <br />
                                        Service Area: {center.covered_area.join(", ")}
                                    </Popup>
                                </Marker>
                            ))}
                        </MapContainer>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MapSection;
