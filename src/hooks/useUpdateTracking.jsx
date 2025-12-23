import { useState } from 'react';
import useAxiosSecure from './useAxiosSecure';

const useUpdateTracking = () => {
    const axiosSecure = useAxiosSecure();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    const updateTracking = async ({
        trackingId,
        parcelId,
        status,
        location = '',
        updatedBy = 'Admin'
    }) => {
        if (!parcelId || !status) {
            throw new Error('Parcel ID and status are required');
        }

        setLoading(true);
        setError(null);
        setSuccess(false);

        try {
            const trackingData = {
                tracking_id: trackingId,
                parcel_id: parcelId,
                status,
                location,
                updated_by: updatedBy
            };

            const res = await axiosSecure.patch('/tracking', trackingData);

            setSuccess(true);
            return res.data;
        } catch (err) {
            setError(err.message || 'Failed to update tracking');
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return { updateTracking, loading, error, success };
};

export default useUpdateTracking;
