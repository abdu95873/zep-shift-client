import axios from 'axios';
import React from 'react';

export const baseURL = "http://localhost:5000";


const axiosSecure = axios.create({
    baseURL: 'http://localhost:5000',

})

const useAxiosSecure = () => {

    return axiosSecure;
};

export default useAxiosSecure;