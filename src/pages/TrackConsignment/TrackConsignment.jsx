import React, { useState } from "react";

const TrackConsignment = () => {
    const [trackingCode, setTrackingCode] = useState("");
    const [data, setData] = useState(null);

    // Mock data (Replace with real API later)
    const mockData = {
        date: "May 31, 2025 09:41 PM",
        id: "149877675",
        invoice: "24227",
        trackingCode: "01UWJEVXWE2982307SH55YV7",
        name: "Zahid Hossain",
        address: "Madrasha Road, Chandpur Sadar, Chandpur, 3600, BD",
        phone: "01780448866",
        approved: "N/A",
        weight: "1 KG",
        cod: "0 TK",
        status: "Pending",
        updates: [
            { time: "Jun 02, 2025 - 12:21 AM", message: "Assigned to rider" },
            { time: "Jun 02, 2025 - 12:21 AM", message: "Assigned to rider" },
            { time: "Jun 02, 2025 - 12:21 AM", message: "Assigned to rider" },
        ],
    };

    const handleSearch = () => {
        if (trackingCode === mockData.trackingCode) {
            setData(mockData);
        } else {
            setData({ error: "Tracking code not found" });
        }
    };

    return (
        <div className="w-full bg-white py-16 px-4 md:px-10 lg:px-20">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Track Your Consignment
            </h1>
            <p className="text-gray-600 mb-8">
                Now you can easily track your consignment
            </p>

            {/* Search Box */}
            <div className="flex flex-col sm:flex-row gap-3 mb-14 max-w-xl">
                <input
                    type="text"
                    placeholder="Search tracking code here"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none"
                    value={trackingCode}
                    onChange={(e) => setTrackingCode(e.target.value)}
                />
                <button
                    onClick={handleSearch}
                    className="bg-lime-500 text-white font-semibold px-6 py-3 rounded-lg"
                >
                    Search
                </button>
            </div>

            {/* Show error */}
            {data?.error && (
                <p className="text-red-500 text-lg font-medium">{data.error}</p>
            )}

            {data && !data.error && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {/* Product Details */}
                    <div className="bg-gray-100 rounded-2xl p-8 shadow-sm">
                        <h2 className="text-xl font-bold mb-6">Product details</h2>

                        <div className="space-y-2 text-gray-700">
                            <p>
                                <strong>Date:</strong> {data.date}
                            </p>
                            <p>
                                <strong>ID:</strong> {data.id}
                            </p>
                            <p>
                                <strong>Invoice:</strong> {data.invoice}
                            </p>
                            <p>
                                <strong>Tracking Code:</strong> {data.trackingCode}
                            </p>
                        </div>

                        <div className="mt-6 space-y-2 text-gray-700">
                            <p>
                                <strong>Name:</strong> {data.name}
                            </p>
                            <p>
                                <strong>Address:</strong> {data.address}
                            </p>
                            <p>
                                <strong>Phone:</strong> {data.phone}
                            </p>
                        </div>

                        <div className="mt-6 space-y-2 text-gray-700">
                            <p>
                                <strong>Approved:</strong> {data.approved}
                            </p>
                            <p>
                                <strong>Weight:</strong> {data.weight}
                            </p>
                            <p>
                                <strong>COD:</strong> {data.cod}
                            </p>
                            <p className="text-yellow-500 font-semibold">{data.status}</p>
                        </div>
                    </div>

                    {/* Tracking Updates */}
                    <div className="bg-gray-100 rounded-2xl p-8 shadow-sm">
                        <h2 className="text-xl font-bold mb-6">Tracking Updates</h2>

                        <div className="space-y-6">
                            {data.updates.map((u, idx) => (
                                <div key={idx} className="flex items-center gap-4">
                                    {/* Date */}
                                    <div className="text-sm text-gray-600">{u.time}</div>

                                    {/* Green icon */}
                                    <div className="w-6 h-6 rounded-full border-2 border-lime-500 flex items-center justify-center">
                                        <div className="w-3 h-3 bg-lime-500 rounded-full"></div>
                                    </div>

                                    {/* Message */}
                                    <div className="text-sm font-medium text-gray-700">
                                        {u.message}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
export default TrackConsignment;