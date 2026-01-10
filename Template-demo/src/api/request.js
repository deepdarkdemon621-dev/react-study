import axios from 'axios';

const request = axios.create({
    baseURL: 'https://jsonplaceholder.typicode.com/users',
    // 默认前缀
    //   timeout: 10000,
});

// 请求拦截器
request.interceptors.request.use(
    config => {
        // 比如加 token
        // config.headers.Authorization = 'Bearer xxx'
        return config;
    },
    error => Promise.reject(error)
);

// 响应拦截器
request.interceptors.response.use(
    response => response.data, // 直接返回 data，省事
    error => Promise.reject(error)
);

export default request;
