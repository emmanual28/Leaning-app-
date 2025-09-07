import axios from "axios";


const axiosInstance = axios.create({
    baseURL : 'http://localhost:5000'
})
axiosInstance.interceptors.request.use((config)=> {
    // const accesstocken = JSON.parse(sessionStorage.getItem('accesstocken')) || ''
    const accesstocken = JSON.parse(sessionStorage.getItem('accesstocken')) || ''

    if(accesstocken) {
        config.headers.Authorization = `Bearer ${accesstocken}`
    }
    return config 
},(err)=> Promise.reject(err)
);
export default axiosInstance;
