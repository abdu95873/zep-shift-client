import { useForm, useWatch } from "react-hook-form";
import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";
import { useQuery } from "@tanstack/react-query";


// Function to generate a unique tracking ID

const generateTrackingID = () => {
    const prefix = "PCL";
    const timestamp = Date.now().toString(36);
    const randomString = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `${prefix}-${timestamp}-${randomString}`;
};


// SendParcelSection Component

const SendParcelSection = () => {

    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();
    const { register, handleSubmit, reset, control, setValue, watch } = useForm();
    const [cost, setCost] = useState(null);



    // Fetch service centers
    const { data: serviceCenters = [], isLoading, isError } = useQuery({
        queryKey: ["serviceCenters"],
        queryFn: async () => {
            const res = await axiosSecure.get("/service-centers");
            return res.data;
        },
        staleTime: 5 * 60 * 1000,
    });



    // Watch parcel type and regions
    const parcelType = useWatch({ control, name: "parcelType" });
    const isDocument = parcelType === "document";

    const senderRegion = watch("senderRegion");
    const receiverRegion = watch("receiverRegion");



    // Regions
    const regions = [...new Set(serviceCenters.map(c => c.region))];


    // Get districts by region
    const districtsByRegion = (region) => {
        if (!region) return [];
        return serviceCenters
            .filter(c => c.region === region)
            .map(c => c.district);
    };



    // Reset districts when region changes
    useEffect(() => {
        setValue("senderDistrict", "");
    }, [senderRegion, setValue]);

    useEffect(() => {
        setValue("receiverDistrict", "");
    }, [receiverRegion, setValue]);




    // Handle form submission

    const onSubmit = (data) => {
        const isDocument = data.parcelType === "document";
        const isSameDistrict = data.senderDistrict === data.receiverDistrict;
        const parcelWeight = parseFloat(data.parcelWeight) || 0;

        let calculatedCost = 0;
        let breakdown = [];

        if (isDocument) {
            calculatedCost = isSameDistrict ? 60 : 80;
            breakdown.push(`Base Cost for Document: ৳${calculatedCost}`);
        } else {
            if (parcelWeight <= 3) {
                calculatedCost = isSameDistrict ? 110 : 150;
                breakdown.push(`Base Cost for Non-Document: ৳${calculatedCost}`);
            } else {
                const minCharge = isSameDistrict ? 110 : 150;
                const extraWeight = parcelWeight - 3;
                const extraCharge = isSameDistrict ? extraWeight * 40 : extraWeight * 40 + 40;

                calculatedCost = minCharge + extraCharge;
                breakdown.push(`Base Cost for first 3kg: ৳${minCharge}`);
                breakdown.push(`Extra weight (${extraWeight}kg): ৳${extraWeight * 40}`);
                if (!isSameDistrict) breakdown.push(`Outside city extra: ৳40`);
            }
        }

        Swal.fire({
            title: "Agree with the Cost?",
            html: `<ul style="text-align:left;">${breakdown.map(item => `<li>${item}</li>`).join("")}</ul>
             <p style="margin-top:10px;"><strong>Total: ৳${calculatedCost}</strong></p>`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Proceed to Payment",
            cancelButtonText: "Continue Editing"
        }).then((result) => {
            if (result.isConfirmed) {

                // Prepare parcel data

                const parcelData = {
                    ...data,
                    cost: calculatedCost,
                    creatorEmail: user?.email || "unknown",
                    payment_status: 'unpaid',
                    delivery_status: 'not_collected',
                    createdAt: new Date().toISOString(),
                    tracking_id: generateTrackingID()
                };



                // Submit parcel data to server

                axiosSecure.post('/parcels', parcelData)
                    .then(res => {
                        if (res.data.insertedId) {
                            Swal.fire({
                                icon: "success",
                                title: "Parcel Sent!",
                                text: "Your parcel has been successfully booked."
                            });
                        }
                        reset();
                        setCost(null);
                    })
                    .catch(err => {
                        Swal.fire({
                            icon: "error",
                            title: "Error!",
                            text: "Something went wrong while booking your parcel."
                        });
                        console.error(err);
                    });
            }
        });

        setCost(calculatedCost);
    };

    if (isLoading) return <p>Loading service centers...</p>;
    if (isError) return <p>Failed to load service centers.</p>;

    return (
        <section className="w-full py-12 bg-base-100">
            <div className="container mx-auto px-4">
                <h1 className="text-4xl font-bold mb-6">Send A Parcel</h1>
                <p className="text-lg mb-8">Enter your parcel details</p>

                <form onSubmit={handleSubmit(onSubmit)} className="card bg-base-100 shadow-lg p-8 rounded-2xl space-y-8">
                    {/* Parcel Type */}
                    <div className="flex items-center gap-8">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="radio" value="document" {...register("parcelType", { required: true })} className="radio radio-success" />
                            <span>Document</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="radio" value="non-document" {...register("parcelType", { required: true })} className="radio radio-success" />
                            <span>Not-Document</span>
                        </label>
                    </div>

                    {/* Parcel Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="font-medium">Parcel Name</label>
                            <input {...register("parcelName")} className="input input-bordered w-full mt-1" placeholder="Parcel Name" />
                        </div>
                        {!isDocument && (
                            <div>
                                <label className="font-medium">Parcel Weight (KG)</label>
                                <input type="number" {...register("parcelWeight")} className="input input-bordered w-full mt-1" placeholder="Parcel Weight (Kg)" />
                            </div>
                        )}
                    </div>

                    {/* Sender Details */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div>
                            <h2 className="text-xl font-semibold mb-4">Sender Details</h2>
                            <div className="space-y-4">
                                <input {...register("senderName")} className="input input-bordered w-full" placeholder="Sender Name" />
                                <input {...register("senderEmail")} className="input input-bordered w-full" placeholder="Sender Email" />
                                <input {...register("senderAddress")} className="input input-bordered w-full" placeholder="Address" />
                                <input {...register("senderPhone")} className="input input-bordered w-full" placeholder="Sender Phone No" />
                                <select {...register("senderRegion")} className="select select-bordered w-full" defaultValue="">
                                    <option value="" disabled>Select Region</option>
                                    {regions.map((region, i) => <option key={i} value={region}>{region}</option>)}
                                </select>
                                <select {...register("senderDistrict")} className="select select-bordered w-full" defaultValue="" disabled={!senderRegion}>
                                    <option value="" disabled>Select District</option>
                                    {districtsByRegion(senderRegion).map((district, i) => <option key={i} value={district}>{district}</option>)}
                                </select>
                            </div>
                        </div>

                        {/* Receiver Details */}
                        <div>
                            <h2 className="text-xl font-semibold mb-4">Receiver Details</h2>
                            <div className="space-y-4">
                                <input {...register("receiverName")} className="input input-bordered w-full" placeholder="Receiver Name" />
                                <input {...register("receiverEmail")} className="input input-bordered w-full" placeholder="Receiver Email" />
                                <input {...register("receiverAddress")} className="input input-bordered w-full" placeholder="Receiver Address" />
                                <input {...register("receiverPhone")} className="input input-bordered w-full" placeholder="Receiver Contact No" />
                                <select {...register("receiverRegion")} className="select select-bordered w-full" defaultValue="">
                                    <option value="" disabled>Select Region</option>
                                    {regions.map((region, i) => <option key={i} value={region}>{region}</option>)}
                                </select>
                                <select {...register("receiverDistrict")} className="select select-bordered w-full" defaultValue="" disabled={!receiverRegion}>
                                    <option value="" disabled>Select District</option>
                                    {districtsByRegion(receiverRegion).map((district, i) => <option key={i} value={district}>{district}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Pickup & COD */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
                        <div>
                            <label className="font-medium">Pickup Date</label>
                            <input type="date" {...register("pickupDate")} className="input input-bordered w-full mt-1" />
                        </div>
                        <div>
                            <label className="font-medium">Pickup Time</label>
                            <input type="time" {...register("pickupTime")} className="input input-bordered w-full mt-1" />
                        </div>
                        <div>
                            <label className="flex items-center gap-2">
                                <input type="checkbox" {...register("cod")} className="checkbox checkbox-success" />
                                <span>Cash on Delivery (COD)</span>
                            </label>
                            <input type="number" {...register("codAmount")} className="input input-bordered w-full mt-2" placeholder="COD Amount (if any)" />
                        </div>
                    </div>

                    {cost !== null && <p className="text-xl font-semibold mt-4">Estimated Parcel Cost: ৳{cost}</p>}

                    <div className="flex items-center gap-4 mt-4">
                        <button type="submit" className="btn bg-lime-300 text-black border-none rounded-xl hover:bg-lime-200 w-fit px-6">Proceed to Confirm Booking</button>
                        <button type="button" onClick={() => { reset(); setCost(null); }} className="btn btn-outline rounded-xl">Reset</button>
                    </div>
                </form>
            </div>
        </section>
    );
};

export default SendParcelSection;
