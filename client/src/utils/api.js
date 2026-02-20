import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000/api', // Adjust if backend runs on different port
    headers: {
        'Content-Type': 'application/json',
    },
});

export default api;
