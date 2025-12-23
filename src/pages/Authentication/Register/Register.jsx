import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import SocialLogin from "../SocialLogin/SocialLogin";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const Register = () => {
    const { register, handleSubmit, watch, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const { registerUser, updateUserProfile } = useAuth();
    const axiosSecure = useAxiosSecure(); // ✅ IMPORTANT

    const [selectedImage, setSelectedImage] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [uploading, setUploading] = useState(false);

    const password = watch("password");

    // =========================
    // Image select & preview
    // =========================
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (previewUrl) URL.revokeObjectURL(previewUrl); // revoke old URL
            setSelectedImage(file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };


    // =========================
    // Upload image to backend
    // =========================
    const uploadImage = async () => {
        if (!selectedImage) return null;
        console.log("Selected file:", selectedImage);

        const formData = new FormData();
        formData.append("image", selectedImage);

        try {
            setUploading(true);
            const res = await axiosSecure.post("/uploads", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            return `${import.meta.env.VITE_API_URL}${res.data.filePath}`;

        } catch (error) {
            console.error("Image upload failed:", error.response?.data || error.message);
            return null;
        } finally {
            setUploading(false);
        }
    };

    // =========================
    // Submit handler
    // =========================
    const onSubmit = async (data) => {
        let imageUrl = null;

        if (selectedImage) {
            imageUrl = await uploadImage();
            if (!imageUrl) {
                alert("Image upload failed");
                return;
            }
        }

        const registerData = {
            name: data.name.trim(),
            email: data.email.trim(),
            password: data.password,
            image: imageUrl,
        };

        console.log("Register Data:", registerData);

        try {
            const result = await registerUser(registerData.email, registerData.password);
            console.log("Firebase user:", result.user);

            await updateUserProfile({
                displayName: registerData.name,
                photoURL: registerData.image,
            });
            console.log("Profile updated successfully");

            // Later: send registerData to backend users collection
            navigate("/");
        } catch (error) {
            console.error("Registration failed:", error.message);
        }
    };

    return (
        <div className="flex w-full h-screen items-center justify-center bg-base-200 px-4">
            <div className="card max-w-sm w-full shadow-2xl bg-base-100">
                <div className="px-6 pt-6">
                    <h1 className="text-3xl mb-1">Create an Account</h1>
                    <p className="text-gray-600">Register with ProFast</p>
                </div>

                <div className="card-body">
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

                        {/* Image */}
                        <div>
                            <label className="label font-medium">Profile Image</label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                                className="input input-bordered w-full"
                            />

                            {previewUrl && (
                                <div className="mt-2">
                                    <img
                                        src={previewUrl}
                                        alt="Preview"
                                        className="w-24 h-24 object-cover rounded-full border"
                                    />
                                </div>
                            )}
                        </div>

                        {/* Name */}
                        <div>
                            <label className="label font-medium">Name</label>
                            <input
                                type="text"
                                className="input input-bordered w-full"
                                {...register("name", { required: "Name is required" })}
                            />
                            {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
                        </div>

                        {/* Email */}
                        <div>
                            <label className="label font-medium">Email</label>
                            <input
                                type="email"
                                className="input input-bordered w-full"
                                {...register("email", {
                                    required: "Email is required",
                                    pattern: {
                                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                        message: "Invalid email address",
                                    },
                                })}
                            />
                            {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
                        </div>

                        {/* Password */}
                        <div>
                            <label className="label font-medium">Password</label>
                            <input
                                type="password"
                                className="input input-bordered w-full"
                                {...register("password", {
                                    required: "Password is required",
                                    minLength: { value: 6, message: "Min 6 characters" },
                                })}
                            />
                            {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label className="label font-medium">Confirm Password</label>
                            <input
                                type="password"
                                className="input input-bordered w-full"
                                {...register("confirmPassword", {
                                    required: "Confirm your password",
                                    validate: value => value === password || "Passwords do not match",
                                })}
                            />
                            {errors.confirmPassword && (
                                <p className="text-red-500 text-sm">{errors.confirmPassword.message}</p>
                            )}
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={uploading}
                            className="btn bg-lime-300 w-full"
                        >
                            {uploading ? "Uploading..." : "Register"}
                        </button>

                        <div className="flex justify-between text-sm opacity-70">
                            <span>Already have an account?</span>
                            <Link to="/login" className="link text-lime-700">Login</Link>
                        </div>

                        <div className="text-center opacity-50">Or</div>
                        <SocialLogin />
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Register;
