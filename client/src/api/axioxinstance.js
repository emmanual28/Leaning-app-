import axios from "axios";


const axiosInstance = axios.create({
    baseURL : 'http://localhost:5000'
})

// Request interceptor to add auth token
axiosInstance.interceptors.request.use((config)=> {
    const accesstocken = JSON.parse(sessionStorage.getItem('accesstocken')) || ''

    if(accesstocken) {
        config.headers.Authorization = `Bearer ${accesstocken}`
    }
    return config
},(err)=> Promise.reject(err)
);

// Response interceptor to handle auth errors
axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        // If we get a 401 response, clear the token and redirect to auth
        if (error.response?.status === 401) {
            sessionStorage.removeItem('accesstocken');
            // Only redirect if we're not already on the auth page
            if (!window.location.pathname.includes('/auth')) {
                window.location.href = '/auth';
            }
        }
        return Promise.reject(error);
    }
);

export default axiosInstance;
