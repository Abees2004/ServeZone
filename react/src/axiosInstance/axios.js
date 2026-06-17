import axios from "axios";
import { toast } from "react-toastify";

const BASE_URL = "http://127.0.0.1:8000";

const axiosInstance = axios.create({
    baseURL: BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

axiosInstance.interceptors.request.use(
    (config) => {
        const access = localStorage.getItem("access");

        if (access) {
            config.headers.Authorization = `Bearer ${access}`;
        }

        if (config.data instanceof FormData) {
            delete config.headers["Content-Type"];
        }

        return config;
    },
    (error) => Promise.reject(error)
);


axiosInstance.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;
        const statusCode = error.response?.status;


        if (statusCode === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            try {
                const refresh = localStorage.getItem("refresh");

                if (!refresh) {
                    _forceLogout("Session expired. Please sign in again.");
                    return Promise.reject(error);
                }

                const res = await axios.post(`${BASE_URL}/api/users/refresh/`, {
                    refresh: refresh,
                });

                localStorage.setItem("access", res.data.access);

                axiosInstance.defaults.headers.Authorization = `Bearer ${res.data.access}`;
                originalRequest.headers.Authorization = `Bearer ${res.data.access}`;

                return axiosInstance(originalRequest);
            } catch (refreshError) {
                _forceLogout("Session expired. Please sign in again.");
                return Promise.reject(refreshError);
            }
        }

        if (statusCode === 403) {
            toast.error(
                error.response?.data?.error?.message ||
                error.response?.data?.detail ||
                "You do not have permission to perform this action."
            );
        }

        if (statusCode === 404) {
            toast.error(
                error.response?.data?.error?.message ||
                error.response?.data?.detail ||
                "The requested resource was not found."
            );
        }

        if (statusCode >= 500) {
            toast.error(
                error.response?.data?.error?.message ||
                "Server error. Please try again later."
            );
        }
        if (!error.response) {
            toast.error("Network error. Please check your connection.");
        }

        return Promise.reject(error);
    }
);


function _forceLogout(message) {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("role");
    localStorage.removeItem("user");
    if (message) toast.error(message);
    window.location.href = "/login";
}

export default axiosInstance;
