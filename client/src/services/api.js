import axios from 'axios';
const api=axios.create({baseURL:import.meta.env.VITE_API_URL||'http://localhost:4000/api',withCredentials:true});
api.interceptors.response.use(r=>r,e=>Promise.reject(new Error(e.response?.data?.error||'Could not reach Kin. Check that the API is running.')));
export default api;
