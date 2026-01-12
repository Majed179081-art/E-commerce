import axios from "axios";
import Cookie from "cookie-universal";
import { toast } from "react-toastify";
import { fallbackCache } from "../Fallback/Fallback"; // 👈 الجديد فقط

export const baseURL = "http://127.0.0.1:8000/api";
const cookie = Cookie();
const IS_DEMO = "true";

const Axios = axios.create({
  baseURL,
  timeout: 30000,
  withCredentials: true,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
    "X-Requested-With": "XMLHttpRequest",
  },
});

// =====================
// REQUEST INTERCEPTOR
// =====================
Axios.interceptors.request.use(
  (config) => {
    const token =
      cookie.get("e-commerce") || localStorage.getItem("e-commerce");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    if (IS_DEMO && config.method !== "get") {
      toast.info("⚠️ Demo Mode: This action won't affect real data.");
      return Promise.reject({
        message: "Demo Mode: Request blocked",
        isDemo: true,
        config,
      });
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// =====================
// RESPONSE INTERCEPTOR
// =====================
Axios.interceptors.response.use(
  (response) => {
    if (response.config.method === "get") {
      try {
        const key = `cache_${response.config.url}`;
        localStorage.setItem(key, JSON.stringify(response.data));
      } catch (e) {
        console.warn("Cache failed:", e);
      }
    }
    return response;
  },
  (error) => {
    const originalConfig = error.config;

    // لو السيرفر رد
    if (error.response) {
      if (error.response.status === 401) {
        cookie.remove("e-commerce");
        localStorage.removeItem("e-commerce");
        window.location.href = "/login";
      }
      return Promise.reject(error);
    }

    // =====================
    // OFFLINE / SERVER DOWN
    // =====================
    if (!error.response && originalConfig?.method === "get") {
      const key = `cache_${originalConfig.url}`;

      // 1️⃣ localStorage
      const cached = localStorage.getItem(key);
      if (cached) {
        return Promise.resolve({ data: JSON.parse(cached) });
      }

      // 2️⃣ fallback file
      if (fallbackCache[key]) {
        return Promise.resolve({ data: fallbackCache[key] });
      }
    }

    return Promise.reject(error);
  }
);

export { Axios };
