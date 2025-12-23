import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import useUpdateTracking from '../../../hooks/useUpdateTracking';
import { CloudHail } from 'lucide-react';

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
    unpaid: 'badge-error',
    paid: 'badge-info',
    'ready-to-pickup': 'badge-warning',
    'in-transit': 'badge-primary',
    'reached-service-center': 'badge-info',
    shipped: 'badge-primary',
    'ready-for-delivery': 'badge-warning',
    delivered: 'badge-success',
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
    const { data: parcels = [], isLoading: parcelsLoading, refetch } = useQuery({
        queryKey: ['adminParcels'],
        queryFn: async () => {
            const res = await axiosSecure.get('/parcels');
            return res.data;
        },
    });

    // Fetch tracking logs
    const { data: trackingLogs = [], isLoading: logsLoading, refetch: refetchLogs } = useQuery({
        queryKey: ['trackingLogs'],
        queryFn: async () => {
            const res = await axiosSecure.get('/tracking');
            return res.data;
        },
    });

    // Fetch service centers
    const { data: serviceCenters = [], isLoading: scLoading, isError: scError } = useQuery({
        queryKey: ['serviceCenters'],
        queryFn: async () => {
            const res = await axiosSecure.get('/service-centers');
            return res.data;
        },
        staleTime: 5 * 60 * 1000
    });

    if (parcelsLoading || logsLoading || scLoading) return <div className="text-center py-20">Loading...</div>;
    if (scError) return <div className="text-center py-20">Failed to load service centers</div>;

    // Merge tracking logs into parcels
    const parcelsWithLogs = parcels.map(parcel => {
        const logs = trackingLogs
            .filter(log => log.parcel_id === parcel._id) // get logs for this parcel
            .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)); // latest first
        return {
            ...parcel,
            latestLog: logs[0] || null, // take the latest log
        };
    });

    // All districts
    const districts = [...new Set(serviceCenters.map(sc => sc.district))];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleUpdate = async () => {
        if (!form.status || !form.location) {
            return Swal.fire('Warning', 'Status and location are required', 'warning');
        }

        try {
            await updateTracking({
                trackingId: selectedParcel.tracking_id || selectedParcel._id,
                parcelId: selectedParcel._id,
                status: form.status,
                location: form.location,
                updatedBy: 'Admin'
            });

            Swal.fire('Success', 'Tracking updated successfully', 'success');
            setForm({ location: '', status: '', note: '' });
            setSelectedParcel(null);

            // 🔄 Refetch parcels and tracking logs
            await Promise.all([refetch(), refetchLogs()]);

        } catch (err) {
            Swal.fire('Error', err.message || 'Failed to update tracking', 'error');
        }
    };


    return (
        <div className="p-6 bg-base-100 rounded-xl shadow-md">
            <h2 className="text-xl font-bold mb-6">Parcel Tracking Management</h2>

            {/* Parcel Table */}
            <table className="table table-zebra w-full">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Parcel ID</th>
                        <th>Email</th>
                        <th>Latest Status</th>
                        <th>Last Updated</th>
                        <th>Location</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {parcelsWithLogs.map((parcel, index) => (
                        <tr key={parcel._id}>
                            <td>{index + 1}</td>
                            <td>{parcel._id.slice(0, 10)}...</td>
                            <td>{parcel.senderEmail}</td>

                            {/* Latest Status */}
                            <td>
                                <span className={`badge ${STATUS_COLOR[parcel.latestLog?.status] || 'badge-info'}`}>
                                    {parcel.latestLog?.status ? parcel.latestLog.status.replace(/-/g, ' ') : 'Pending'}
                                </span>
                            </td>

                            {/* Last Updated */}
                            <td>
                                {parcel.latestLog?.timestamp
                                    ? new Date(parcel.latestLog.timestamp).toLocaleString()
                                    : 'N/A'}
                            </td>

                            {/* Location */}
                            <td>{parcel.latestLog?.location || 'N/A'}</td>

                            {/* Action */}
                            <td>
                                <button
                                    className="btn btn-sm btn-primary"
                                    onClick={() => {
                                        setSelectedParcel(parcel);
                                        setForm({
                                            location: parcel.latestLog?.location || '',
                                            status: parcel.latestLog?.status || '',
                                            note: ''
                                        });
                                        console.log(setForm)
                                    }}
                                >
                                    Update
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>


            {/* Update Tracking Form */}
            {selectedParcel && (
                <div className="mt-6 bg-base-200 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold mb-4">Update Tracking</h3>

                    <div className="flex flex-col gap-3 max-w-md">
                        <select
                            name="location"
                            value={form.location}
                            onChange={handleChange}
                            className="select select-bordered"
                        >
                            <option value="">Select District</option>
                            {districts.map((district, i) => (
                                <option key={i} value={district}>{district}</option>
                            ))}
                        </select>

                        <select
                            name="status"
                            value={form.status}
                            onChange={handleChange}
                            className="select select-bordered"
                        >
                            <option value="">Select Status</option>
                            {PARCEL_STATUSES.map(status => (
                                <option key={status} value={status}>{status.replace(/-/g, ' ')}</option>
                            ))}
                        </select>

                        <input
                            type="text"
                            name="note"
                            value={form.note}
                            onChange={handleChange}
                            placeholder="Note (optional)"
                            className="input input-bordered"
                        />

                        <div className="flex gap-3">
                            <button
                                disabled={updating || !form.status || !form.location}
                                className={`btn btn-success ${updating ? 'loading' : ''}`}
                                onClick={handleUpdate}
                            >
                                Save
                            </button>
                            <button className="btn btn-ghost" onClick={() => setSelectedParcel(null)}>Cancel</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminTracking;
