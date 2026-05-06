import axios from 'axios';

const instance = axios.create({
    baseURL: 'http://localhost:5000/api',
    headers: {
        'Content-Type': 'application/json'
    }
});

// THIẾU DÒNG NÀY LÀ LỖI NGAY:
export default instance;