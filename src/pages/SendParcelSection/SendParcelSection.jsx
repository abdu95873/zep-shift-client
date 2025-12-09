import React from "react";
import { useForm } from "react-hook-form";

const SendParcelSection = () => {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();

    const onSubmit = (data) => {
        console.log("Form Data ➤", data);
        alert("Form submitted! Check console.");
    };

    return (
        <section className="w-full py-12 bg-base-100">
            <div className="container mx-auto px-4">
                <h1 className="text-4xl font-bold mb-6">Send A Parcel</h1>
                <p className="text-lg mb-8">Enter your parcel details</p>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="card bg-base-100 shadow-lg p-8 rounded-2xl space-y-8"
                >
                    {/* Parcel Type */}
                    <div className="flex items-center gap-8">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="radio"
                                value="document"
                                {...register("parcelType", { required: true })}
                                className="radio radio-success"
                            />
                            <span>Document</span>
                        </label>

                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="radio"
                                value="not-document"
                                {...register("parcelType", { required: true })}
                                className="radio radio-success"
                            />
                            <span>Not-Document</span>
                        </label>
                    </div>

                    {/* Basic Parcel Info */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div>
                            <label className="font-medium">Parcel Name</label>
                            <input
                                {...register("parcelName")}
                                className="input input-bordered w-full mt-1"
                                placeholder="Parcel Name"
                            />
                        </div>

                        <div>
                            <label className="font-medium">Parcel Weight (KG)</label>
                            <input
                                {...register("parcelWeight")}
                                className="input input-bordered w-full mt-1"
                                placeholder="Parcel Weight (Kg)"
                            />
                        </div>

                        <div>
                            <label className="font-medium">Number of Items</label>
                            <input
                                type="number"
                                {...register("itemCount")}
                                className="input input-bordered w-full mt-1"
                                placeholder="1"
                                min={1}
                            />
                        </div>
                    </div>

                    {/* Dimensions */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        <div>
                            <label className="font-medium">Length (cm)</label>
                            <input
                                type="number"
                                {...register("length")}
                                className="input input-bordered w-full mt-1"
                                placeholder="Length"
                            />
                        </div>

                        <div>
                            <label className="font-medium">Width (cm)</label>
                            <input
                                type="number"
                                {...register("width")}
                                className="input input-bordered w-full mt-1"
                                placeholder="Width"
                            />
                        </div>

                        <div>
                            <label className="font-medium">Height (cm)</label>
                            <input
                                type="number"
                                {...register("height")}
                                className="input input-bordered w-full mt-1"
                                placeholder="Height"
                            />
                        </div>

                        <div>
                            <label className="font-medium">Declared Value</label>
                            <input
                                type="number"
                                {...register("declaredValue")}
                                className="input input-bordered w-full mt-1"
                                placeholder="Declared Value"
                            />
                        </div>
                    </div>

                    {/* Sender & Receiver */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {/* Sender */}
                        <div>
                            <h2 className="text-xl font-semibold mb-4">Sender Details</h2>

                            <div className="space-y-4">
                                <input
                                    {...register("senderName")}
                                    className="input input-bordered w-full"
                                    placeholder="Sender Name"
                                />

                                <input
                                    {...register("senderAddress")}
                                    className="input input-bordered w-full"
                                    placeholder="Address"
                                />

                                <input
                                    {...register("senderPhone")}
                                    className="input input-bordered w-full"
                                    placeholder="Sender Phone No"
                                />

                                <select
                                    {...register("senderDistrict")}
                                    className="select select-bordered w-full"
                                >
                                    <option>Select your District</option>
                                </select>

                                <textarea
                                    {...register("pickupInstruction")}
                                    className="textarea textarea-bordered w-full"
                                    placeholder="Pickup Instruction"
                                    rows={3}
                                ></textarea>
                            </div>
                        </div>

                        {/* Receiver */}
                        <div>
                            <h2 className="text-xl font-semibold mb-4">Receiver Details</h2>

                            <div className="space-y-4">
                                <input
                                    {...register("receiverName")}
                                    className="input input-bordered w-full"
                                    placeholder="Receiver Name"
                                />

                                <input
                                    {...register("receiverAddress")}
                                    className="input input-bordered w-full"
                                    placeholder="Receiver Address"
                                />

                                <input
                                    {...register("receiverPhone")}
                                    className="input input-bordered w-full"
                                    placeholder="Receiver Contact No"
                                />

                                <select
                                    {...register("receiverDistrict")}
                                    className="select select-bordered w-full"
                                >
                                    <option>Select Receiver District</option>
                                </select>

                                <textarea
                                    {...register("deliveryInstruction")}
                                    className="textarea textarea-bordered w-full"
                                    placeholder="Delivery Instruction"
                                    rows={3}
                                ></textarea>
                            </div>
                        </div>
                    </div>

                    {/* COD + Pickup */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
                        <div>
                            <label className="font-medium">Pickup Date</label>
                            <input
                                type="date"
                                {...register("pickupDate")}
                                className="input input-bordered w-full mt-1"
                            />
                        </div>

                        <div>
                            <label className="font-medium">Pickup Time</label>
                            <input
                                type="time"
                                {...register("pickupTime")}
                                className="input input-bordered w-full mt-1"
                            />
                        </div>

                        <div>
                            <label className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    {...register("cod")}
                                    className="checkbox checkbox-success"
                                />
                                <span>Cash on Delivery (COD)</span>
                            </label>

                            <input
                                type="number"
                                {...register("codAmount")}
                                className="input input-bordered w-full mt-2"
                                placeholder="COD Amount (if any)"
                            />
                        </div>
                    </div>

                    <p className="text-sm">* Pickup Time 4pm–7pm Approx.</p>

                    <div className="flex items-center gap-4">
                        <button
                            type="submit"
                            className="btn bg-lime-300 text-black border-none rounded-xl hover:bg-lime-200 w-fit px-6"
                        >
                            Proceed to Confirm Booking
                        </button>

                        <button
                            type="button"
                            onClick={() => reset()}
                            className="btn btn-outline rounded-xl"
                        >
                            Reset
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
};

export default SendParcelSection;
