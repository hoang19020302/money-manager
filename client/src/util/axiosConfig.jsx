import axios from "axios";

const axiosConfig = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
    },
});

// endpoints not requiring authentication
const excludeEndpoints = ["/login", "/register", "/status", "/health", "/activate", "/refresh", "login-with-cookie"];

// request interceptor
axiosConfig.interceptors.request.use(
    (config) => {
        const shouldSkipToken = excludeEndpoints.some((endpoint) => config.url?.includes(endpoint));

        if (!shouldSkipToken) {
            const accessToken = localStorage.getItem("token");
            if (accessToken) {
                config.headers.Authorization = `Bearer ${accessToken}`;
            }
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// response interceptor
axiosConfig.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        if (error.response) {
            if (error.response.status === 401) {
                console.error("Unauthorized:", error.response.data);
                localStorage.removeItem("token");
                window.location.href = "/login";
            } else if (error.response.status === 500) {
                console.error("Server error:", error.response.data);
            }
        } else if (error.code === "ECONNABORTED") {
            console.error("Request timed out:", error.message);
        }
        return Promise.reject(error.response.data);
    }
);

export default axiosConfig;