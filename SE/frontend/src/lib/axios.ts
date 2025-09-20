/* eslint-disable @typescript-eslint/no-explicit-any */
// lib/axios.ts
import axios from "axios";
//Logic xử lý endpoint API
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5001/v1/api",//khai báo URL của API
  withCredentials: true,
});

// Gắn accessToken vào headers
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");//lấy token từ localStorage
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;//gắn token vào headers
  }
  return config;
});

let isRefreshing = false;//kiểm tra xem có đang refresh token không
let failedQueue: any[] = [];//mảng chứa các request chờ đợi khi token được refresh

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) prom.reject(error);//nếu có lỗi thì reject
    else prom.resolve(token);//nếu không có lỗi thì resolve
  });

  failedQueue = [];//reset mảng failedQueue
};

// Interceptor xử lý lỗi (401 Unauthorized)
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Nếu lỗi là 401 và chưa retry lần nào
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;//Đánh dấu là đã thử lại

      if (isRefreshing) {
        // Hàng đợi request chờ token mới
        return new Promise(function (resolve, reject) {
          failedQueue.push({ resolve, reject });//Thêm vào mảng failedQueue
        })
          .then((token) => {
            originalRequest.headers.Authorization = "Bearer " + token;
            return api(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      isRefreshing = true;

      try {
        const refreshToken = localStorage.getItem("refreshToken");
        const res = await axios.post("/auth/refresh", { refreshToken });//Gửi API request refresh token

        const newAccessToken = res.data.accessToken;
        localStorage.setItem("accessToken", newAccessToken);//Lưu token mới vào localStorage

        processQueue(null, newAccessToken);
        originalRequest.headers.Authorization = "Bearer " + newAccessToken;//Gán token mới vào headers
        return api(originalRequest);//Gửi lại request gốc
      } catch (err) {
        processQueue(err, null);//Gửi lại request gốc
        localStorage.removeItem("accessToken");//Xóa token cũ
        localStorage.removeItem("refreshToken");//Xóa token refresh

        return Promise.reject(err);//Trả về promises bị từ chối với lỗi
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);//Trả về promises bị từ chối với lỗi
  }
);

export default api;
