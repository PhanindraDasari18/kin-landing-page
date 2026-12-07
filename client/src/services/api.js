import axios from 'axios';
import {browserDemo} from './browserDemo.js';
const apiUrl=import.meta.env.VITE_API_URL;
const pagesPreview=import.meta.env.VITE_BROWSER_DEMO==='true'||window.location.hostname.endsWith('github.io');
const api=axios.create({baseURL:apiUrl||'http://localhost:4000/api',withCredentials:true});
api.interceptors.request.use(config=>{
  return config;
});
api.interceptors.response.use(r=>r,e=>Promise.reject(new Error(e.response?.data?.error||'Could not reach Kin. Start the API and MongoDB, then try again.')));
export default pagesPreview?browserDemo:api;
