import axios from 'axios';


export const axiosInstance = axios.create({

    baseURL: "http://localhost:5194/api",
    headers: { 'Content-Type': 'application/json' }


});

axiosInstance.interceptors.request.use(

    (request) => {
        const token = localStorage.getItem("token");

        if (token) {
            request.headers.Authorization = `Bearer ${token}`;
        }

        return request;
    })


