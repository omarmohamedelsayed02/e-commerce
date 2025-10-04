import axios from "axios";

// إعداد Axios client
const axiosClient = axios.create({
  baseURL: "https://fakestoreapi.com", // غير الرابط حسب API الخاص بك
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

// Interceptor للطلبات (اختياري لو عندك توكن)
axiosClient.interceptors.request.use(
  (config) => {
    // مثال: إضافة Authorization header
    // const token = localStorage.getItem("token");
    // if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor للاستجابة (للتعامل مع الأخطاء بشكل موحد)
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error.response?.status, error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default axiosClient;
