import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import useUpdateTracking from '../../../hooks/useUpdateTracking';

const PARCEL_STATUSES = [
    'unpaid',
    'paid',
    'ready-to-pickup',
    'in-transit',
    'reached-service-center',
    'shipped',
    'ready-for-delivery',
    'delivered',
];

const STATUS_COLOR = {
    'unpaid': 'badge-error',
    'paid': 'badge-info',
    'ready-to-pickup': 'badge-warning',
    'in-transit': 'badge-primary',
    'reached-service-center': 'badge-info',
    'shipped': 'badge-primary',
    'ready-for-delivery': 'badge-warning',
    'delivered': 'badge-success',
};

const AdminTracking = () => {
    const axiosSecure = useAxiosSecure();
    const { updateTracking, loading: updating } = useUpdateTracking();
    const [selectedParcel, setSelectedParcel] = useState(null);
    const [form, setForm] = useState({
        location: '',
        status: '',
        note: ''
    });

    // Fetch parcels
    const { isPending, data: parcels = [], refetch } = useQuery({
        queryKey: ['adminParcels'],
        queryFn: async () => {
            const res = await axiosSecure.get('/parcels');
            return res.data;
        }
    });

    if (isPending) return <div className="text-center py-20">Loading parcels...</div>;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleUpdate = async (parcelId) => {
        try {
            await updateTracking({ parcelId, ...form, updatedBy: 'Admin' });
            Swal.fire('Success', 'Tracking updated successfully', 'success');
            setForm({ location: '', status: '', note: '' });
            setSelectedParcel(null);
            refetch();
        } catch (err) {
            Swal.fire('Error', err.message || 'Failed to update tracking', 'error');
        }
    };

    return (
        <div className="p-6 bg-base-100 rounded-xl shadow-md">
            <h2 className="text-xl font-bold mb-6">Parcel Tracking Management</h2>

            <table className="table table-zebra w-full">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Parcel ID</th>
                        <th>Email</th>
                        <th>Latest Status</th>
                        <th>Last Updated</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {parcels.map((parcel, index) => {
                        const latestLog = parcel.tracking_logs?.[parcel.tracking_logs.length - 1] || {};
                        return (
                            <tr key={parcel._id}>
                                <td>{index + 1}</td>
                                <td>
                                    <span
                                        className="tooltip tooltip-top cursor-pointer underline decoration-dotted"
                                        data-tip={parcel._id}
                                    >
                                        {parcel._id.slice(0, 10)}...
                                    </span>
                                </td>
                                <td>{parcel.email}</td>
                                <td>
                                    <span className={`badge ${STATUS_COLOR[latestLog.status] || 'badge-info'}`}>
                                        {latestLog.status
                                            ? latestLog.status.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
                                            : 'Pending'}
                                    </span>
                                </td>
                                <td>
                                    {latestLog.timestamp
                                        ? new Date(latestLog.timestamp).toLocaleString()
                                        : 'N/A'}
                                </td>
                                <td>
                                    <button
                                        className="btn btn-sm btn-primary"
                                        onClick={() => setSelectedParcel(parcel._id)}
                                    >
                                        Update
                                    </button>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>

            {selectedParcel && (
                <div className="mt-6 bg-base-200 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold mb-4">Update Tracking</h3>
                    <div className="flex flex-col gap-3 max-w-md">
                        <input
                            type="text"
                            name="location"
                            value={form.location}
                            onChange={handleChange}
                            placeholder="Location"
                            className="input input-bordered w-full"
                        />

                        <select
                            name="status"
                            value={form.status}
                            onChange={handleChange}
                            className="select select-bordered w-full"
                        >
                            <option value="">Select Status</option>
                            {PARCEL_STATUSES.map(status => (
                                <option key={status} value={status}>
                                    {status.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
                                </option>
                            ))}
                        </select>

                        <input
                            type="text"
                            name="note"
                            value={form.note}
                            onChange={handleChange}
                            placeholder="Note (optional)"
                            className="input input-bordered w-full"
                        />

                        <div className="flex gap-3 mt-2">
                            <button
                                className={`btn btn-success ${updating ? 'loading' : ''}`}
                                onClick={() => handleUpdate(selectedParcel)}
                            >
                                Save
                            </button>
                            <button
                                className="btn btn-ghost"
                                onClick={() => setSelectedParcel(null)}
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminTracking;
