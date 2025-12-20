import React from 'react';
import useAuth from '../../../hooks/useAuth';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../../hooks/useAxiosSecure';

const PaymentHistory = () => {
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();

    const { isPending, data = [] } = useQuery({
        queryKey: ['paymentHistory', user?.email],
        enabled: !!user?.email,
        queryFn: async () => {
            const res = await axiosSecure.get(`/payments?email=${user.email}`);
            return res.data;
        }
    });

    if (isPending) {
        return (
            <div className="flex justify-center py-20">
                <span className="loading loading-spinner loading-md"></span>
            </div>
        );
    }

    // 🔽 Sort by latest payment first
    const sortedPayments = [...data].sort(
        (a, b) => new Date(b.paid_at) - new Date(a.paid_at)
    );

    if (sortedPayments.length === 0) {
        return (
            <div className="text-center py-20 text-gray-500">
                No payment history found
            </div>
        );
    }

    return (
        <div className="bg-base-100 rounded-xl shadow-md">
            <div className="p-6 border-b">
                <h2 className="text-lg font-semibold">Payment History</h2>
            </div>

            <ul className="divide-y">
                {sortedPayments.map((payment, index) => (
                    <li
                        key={payment._id}
                        className="flex items-center justify-between p-5 hover:bg-base-200 transition"
                    >
                        {/* Index */}
                        <div className="w-10 text-gray-400 font-mono">
                            {String(index + 1).padStart(2, '0')}
                        </div>

                        {/* Details */}
                        <div className="flex-1">
                            <p className="font-medium">
                                Transaction ID: {payment.transactionId}
                            </p>
                            <p className="text-sm text-gray-500">
                                Parcel Id: {payment.parcelId}
                            </p>
                            <p className="text-sm text-gray-500">
                                Paid on: {new Date(payment.paid_at).toLocaleString()}
                            </p>
                            <p className="text-sm text-gray-500">
                                Email: {payment.email}
                            </p>
                        </div>

                        <div className="w-10 text-gray-400 font-mono">

                        </div>

                        {/* Payment Info */}
                        <div className="text-right">
                            <p className="font-semibold text-error">
                                ৳{payment.amount}
                            </p>
                            <p className="text-xs text-gray-500">
                                {payment.paymentMethod?.[0] || 'Card'}
                            </p>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default PaymentHistory;
