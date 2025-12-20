import { useState } from 'react';
import useAxiosSecure from './useAxiosSecure';


const useUpdateTracking = () => {
    const axiosSecure = useAxiosSecure();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const updateTracking = async ({
        parcelId,
        location,
        status,
        note = '',
        updatedBy = 'System'
    }) => {
        try {
            setLoading(true);
            setError(null);

            const trackingData = {
                parcel_id: parcelId,
                location,
                status,
                note,
                updated_by: updatedBy,
                updatedAt: new Date().toISOString(),
            };

            const res = await axiosSecure.patch(
                `/parcels/${parcelId}/tracking`,
                trackingData
            );

            return res.data;
        } catch (err) {
            setError(err);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return { updateTracking, loading, error };
};

export default useUpdateTracking;
