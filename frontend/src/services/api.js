import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "",
  timeout: 60000,
  headers: { "Content-Type": "application/json" },
});

const token = localStorage.getItem("token");
if (token) {
  api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
}

api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
      delete api.defaults.headers.common["Authorization"];
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

export const generateSummary = (article, save = true) =>
  api.post("/api/generate-summary", { article, save });

export const getHistory = () => api.get("/api/history");

export const getArticle = (id) => api.get(`/api/article/${id}`);

export const deleteArticle = (id) => api.delete(`/api/article/${id}`);

export const getDashboardStats = () => api.get("/api/dashboard/stats");
