import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

const api = axios.create({
    baseURL: BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

// Attach JWT access token to every outgoing request if available
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// --- Authentication Endpoints ---

export async function loginUser(credentials) {
    const response = await api.post("/auth/login", credentials);
    if (response.data?.access_token) {
        localStorage.setItem("token", response.data.access_token);
        localStorage.setItem("user", JSON.stringify(response.data.user));
    }
    return response.data;
}

export async function registerUser(userData) {
    const response = await api.post("/auth/register", userData);
    if (response.data?.access_token) {
        localStorage.setItem("token", response.data.access_token);
        localStorage.setItem("user", JSON.stringify(response.data.user));
    }
    return response.data;
}

export async function getAuthUser() {
    return await api.get("/auth/me");
}

export function logoutUser() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
}

export function getStoredUser() {
    try {
        const u = localStorage.getItem("user");
        return u ? JSON.parse(u) : null;
    } catch {
        return null;
    }
}

// --- Clinical & Patient Endpoints ---

export async function getPatients() {
    return await api.get("/patients/");
}

export async function getPatient(id) {
    return await api.get(`/patients/${id}`);
}

export async function createPatient(patient) {
    return await api.post("/patients/", null, {
        params: {
            name: patient.name,
            age: Number(patient.age),
            gender: patient.gender,
        },
    });
}

export function deleteReport(reportId) {
    return api.delete(`/patients/reports/${reportId}`);
}

export async function getPatientHistory(id) {
    return await api.get(`/patients/${id}/history`);
}

export async function uploadPatientReport(id, data) {
    return await api.post(`/patients/${id}/reports`, data);
}

export async function predictDisease(data) {
    return await api.post("/predict", data);
}

export async function predictPatient(patientId, biomarkers) {
    return await api.post(`/patients/${patientId}/predict`, {
        biomarkers,
    });
}

export async function savePatientReport(patientId, data) {
    return await api.post(`/patients/${patientId}/reports`, data);
}

export async function getDashboard(id) {
    return await api.get(`/patients/${id}/dashboard`);
}

export async function getRecommendation(id) {
    return api.get(`/patients/${id}/recommendation`);
}

export default api;