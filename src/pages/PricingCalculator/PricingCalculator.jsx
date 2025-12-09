import React, { useState } from "react";
import { useForm } from "react-hook-form";

const PricingCalculator = () => {
    const { register, handleSubmit, reset } = useForm();
    const [cost, setCost] = useState(null);

    const onSubmit = (data) => {
        const weight = parseFloat(data.weight) || 0;

        // Example calculation: 10 Tk per kg
        setCost(weight * 10);
    };

    const handleReset = () => {
        reset();
        setCost(null);
    };

    return (
        <section className="bg-white py-12 my-12 rounded-3xl p-8 max-w-6xl mx-auto shadow-md">
            <h2 className="text-3xl font-bold mb-2">Pricing Calculator</h2>
            <p className="text-gray-600 mb-6 w-1/2">
                Enjoy fast, reliable parcel delivery with real-time tracking and zero
                hassle. From personal packages to business shipments — we deliver on
                time, every time.
            </p>

            <hr className="mb-6" />

            <div className="flex flex-col lg:flex-row gap-8 items-center">

                {/* Form */}
                <div className="flex-1 max-w-md w-full">
                    <h3 className="text-xl font-semibold mb-4 text-center lg:text-left">
                        Calculate Your Cost
                    </h3>

                    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>

                        <div>
                            <label className="block text-sm font-medium mb-1">Parcel Type</label>
                            <select
                                {...register("parcelType")}
                                className="input w-full"
                            >
                                <option value="">Select Parcel type</option>
                                <option value="document">Document</option>
                                <option value="package">Package</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">
                                Delivery Destination
                            </label>
                            <select
                                {...register("destination")}
                                className="input w-full"
                            >
                                <option value="">Select Delivery Destination</option>
                                <option value="dhaka">Dhaka</option>
                                <option value="chattogram">Chattogram</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Weight (KG)</label>
                            <input
                                type="number"
                                {...register("weight")}
                                className="input w-full"
                                placeholder="Enter weight"
                            />
                        </div>

                        <div className="flex gap-2 mt-2">
                            <button
                                type="button"
                                onClick={handleReset}
                                className="btn bg-gray-100 text-gray-700 w-1/2"
                            >
                                Reset
                            </button>

                            <button
                                type="submit"
                                className="btn bg-lime-300 w-1/2"
                            >
                                Calculate
                            </button>
                        </div>
                    </form>
                </div>

                {/* Cost Display */}
                <div className="flex-1 flex items-center justify-center">
                    {cost !== null && (
                        <span className="text-4xl font-bold">{cost} Tk</span>
                    )}
                </div>
            </div>
        </section>
    );
};

export default PricingCalculator;
