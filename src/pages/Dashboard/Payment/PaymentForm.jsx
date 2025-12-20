import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
import { useQuery } from '@tanstack/react-query';
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import useAuth from '../../../hooks/useAuth';
import Swal from 'sweetalert2';

const PaymentForm = () => {

    const stripe = useStripe();
    const elements = useElements();
    const axiosSecure = useAxiosSecure();
    const { user } = useAuth();
    const navigate = useNavigate();


    const [errorMessage, setErrorMessage] = useState('');
    const { parcelId } = useParams();
    console.log(parcelId)

    const { isPending, isError, data, error } = useQuery({
        queryKey: ['parcels', parcelId],
        queryFn: async () => {
            const res = await axiosSecure.get(`/parcels/${parcelId}
`);
            return res.data;
        }
    })

    if (isPending) {
        return <span>Loading...</span>
    }

    if (isError) {
        return <span>Error: {error.message}</span>
    }

    console.log(data)
    const amount = data.cost;





    const handleSubmit = async (event) => {
        event.preventDefault();
        // Handle payment submission logic here


        if (!stripe || !elements) {
            // Stripe.js has not loaded yet. Make sure to disable
            // form submission until Stripe.js has loaded.
            return;
        }
        const card = elements.getElement(CardElement);

        if (card == null) {
            return;
        }

        //Step One:  validate card details

        const { error, paymentMethod } = await stripe.createPaymentMethod({
            type: 'card',
            card: card,
        });
        if (error) {
            console.log('[error]', error);
            setErrorMessage(error.message);
        } else {


            setErrorMessage('');
            console.log('[PaymentMethod]', paymentMethod);

            //Step 2: create payment intent on the server
            const res = await axiosSecure.post('/create-payment-intent', {
                amount,
                parcelId


            });
            console.log("payment intent", res.data.clientSecret);
            const clientSecret = res.data.clientSecret;


            //step 3: confirm card payment
            const result = await stripe.confirmCardPayment(clientSecret, {
                payment_method: {
                    card: card,
                    billing_details: {
                        name: user.displayName || 'Anonymous',
                        email: user.email || 'Anonymous',
                    },
                },
            });

            if (result.error) {
                setErrorMessage(result.error.message);
            } else {
                setErrorMessage('');
                if (result.paymentIntent.status === 'succeeded') {

                    const transactionId = result.paymentIntent.id;
                    // Optionally, you can update your server about the successful payment here

                    //Step 4: mark paid also create transaction record

                    const paymentData = {
                        parcelId,
                        email: user.email,
                        amount,
                        transactionId: transactionId,
                        paymentMethod: result.paymentIntent.payment_method_types // <-- pick the first string
                    };




                    const paymentRes = await axiosSecure.post('/payments', paymentData);
                    console.log(paymentRes.data.
                        parcelModifiedCount)

                    if (paymentRes.data.
                        parcelModifiedCount > 0) {


                        Swal.fire({
                            icon: 'success',
                            title: 'Payment Successful!',
                            html: `Transaction ID: <strong>${transactionId}</strong>`,
                            confirmButtonText: 'OK',
                        });

                        navigate('/dashboard/myParcels');
                    }






                }
            }



        }


    };




    return (
        <div className="flex justify-center items-center min-h-screen bg-base-200">
            <form
                onSubmit={handleSubmit}
                className="card w-full max-w-md bg-base-100 shadow-xl p-6 space-y-6"
            >
                <h2 className="text-2xl font-bold text-center">
                    Secure Payment
                </h2>

                {/* Card Input */}
                <div className="border border-gray-300 rounded-lg p-4 focus-within:ring-2 focus-within:ring-primary">
                    <CardElement
                        options={{
                            style: {
                                base: {
                                    fontSize: '16px',
                                    color: '#32325d',
                                    '::placeholder': {
                                        color: '#aab7c4',
                                    },
                                },
                                invalid: {
                                    color: '#fa755a',
                                },
                            },
                        }}
                    />
                </div>

                {/* Pay Button */}
                <button
                    type="submit"
                    disabled={!stripe}
                    className="btn btn-primary w-full text-lg disabled:opacity-50"
                >
                    Pay Now  ${amount}
                </button>
                {errorMessage && (
                    <p className="text-red-500 text-sm text-center">
                        {errorMessage}
                    </p>
                )}

                <p className="text-xs text-center text-gray-500">
                    Your payment is secured by Stripe
                </p>
            </form>
        </div>

    );
};

export default PaymentForm;