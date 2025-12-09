import React from "react";
import { useForm } from "react-hook-form";
import RiderImage from "../../assets/agent-pending.png";

const BeARider = () => {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();

    const onSubmit = (data) => {
        console.log("Rider Form Data →", data);
        alert("Form submitted! Check console.");
    };

    return (
        <section className="bg-white rounded-lg p-8 max-w-6xl mx-auto my-12 shadow-md">
            <div className="flex flex-col lg:flex-row gap-8">

                {/* Left Side - Form */}
                <div className="flex-1">
                    <h2 className="text-3xl font-bold mb-2">Be a Rider</h2>
                    <p className="text-gray-600 mb-6">
                        Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. From personal packages to business shipments — we deliver on time, every time.
                    </p>

                    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>

                        {/* Name */}
                        <div>
                            <label className="block text-sm font-medium mb-1">Your Name</label>
                            <input
                                {...register("name", { required: true })}
                                type="text"
                                placeholder="Your Name"
                                className="input w-full"
                            />
                        </div>

                        {/* License */}
                        <div>
                            <label className="block text-sm font-medium mb-1">Driving License Number</label>
                            <input
                                {...register("license", { required: true })}
                                type="text"
                                placeholder="Driving License Number"
                                className="input w-full"
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-sm font-medium mb-1">Your Email</label>
                            <input
                                {...register("email", { required: true })}
                                type="email"
                                placeholder="Your Email"
                                className="input w-full"
                            />
                        </div>

                        {/* Region + District */}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Your Region</label>
                                <select
                                    {...register("region")}
                                    className="input w-full"
                                >
                                    <option>Select your Region</option>
                                    <option>Region 1</option>
                                    <option>Region 2</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Your District</label>
                                <select
                                    {...register("district")}
                                    className="input w-full"
                                >
                                    <option>Select your District</option>
                                    <option>District 1</option>
                                    <option>District 2</option>
                                </select>
                            </div>
                        </div>

                        {/* NID */}
                        <div>
                            <label className="block text-sm font-medium mb-1">NID No</label>
                            <input
                                {...register("nid", { required: true })}
                                type="text"
                                placeholder="NID"
                                className="input w-full"
                            />
                        </div>

                        {/* Phone */}
                        <div>
                            <label className="block text-sm font-medium mb-1">Phone Number</label>
                            <input
                                {...register("phone", { required: true })}
                                type="text"
                                placeholder="Phone Number"
                                className="input w-full"
                            />
                        </div>

                        {/* Bike Model */}
                        <div>
                            <label className="block text-sm font-medium mb-1">Bike Brand Model and Year</label>
                            <input
                                {...register("bikeModel")}
                                type="text"
                                placeholder="Bike Brand Model and Year"
                                className="input w-full"
                            />
                        </div>

                        {/* Bike Registration */}
                        <div>
                            <label className="block text-sm font-medium mb-1">Bike Registration Number</label>
                            <input
                                {...register("bikeRegNo")}
                                type="text"
                                placeholder="Bike Registration Number"
                                className="input w-full"
                            />
                        </div>

                        {/* About */}
                        <div>
                            <label className="block text-sm font-medium mb-1">Tell Us About Yourself</label>
                            <textarea
                                {...register("about")}
                                placeholder="Tell Us About Yourself"
                                className="input w-full"
                            ></textarea>
                        </div>

                        {/* Buttons */}
                        <button type="submit" className="btn bg-lime-300 w-full mt-4">
                            Submit
                        </button>

                        <button
                            type="button"
                            className="btn btn-outline w-full"
                            onClick={() => reset()}
                        >
                            Reset
                        </button>
                    </form>
                </div>

                {/* Right Side - Image */}
                <div className="flex-1 flex items-center justify-center">
                    <img src={RiderImage} alt="Rider" className="max-w-full h-auto" />
                </div>
            </div>
        </section>
    );
};

export default BeARider;
