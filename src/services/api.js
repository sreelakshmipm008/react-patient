import axios from 'axios';

// ──────────────────────────────────────────────
// Axios instance (for real API usage later)
// ──────────────────────────────────────────────
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
    headers: { 'Content-Type': 'application/json' },
});

// JWT interceptor — attaches token to every request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('spr_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Response interceptor — auto-redirect on 401/403
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && [401, 403].includes(error.response.status)) {
            localStorage.removeItem('spr_token');
            localStorage.removeItem('spr_user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// ──────────────────────────────────────────────
// Sample Patient Data
// ──────────────────────────────────────────────
let patients = [
    {
        id: '1',
        name: 'Aarav Sharma',
        age: 34,
        gender: 'Male',
        bloodGroup: 'O+',
        diagnosis: 'Type 2 Diabetes',
        doctor: 'Dr. Meera Patel',
        lastVisit: '2026-03-15',
        status: 'Active',
    },
    {
        id: '2',
        name: 'Priya Nair',
        age: 28,
        gender: 'Female',
        bloodGroup: 'A-',
        diagnosis: 'Acute Bronchitis',
        doctor: 'Dr. Rajesh Kumar',
        lastVisit: '2026-03-12',
        status: 'Active',
    },
    {
        id: '3',
        name: 'Rohan Gupta',
        age: 56,
        gender: 'Male',
        bloodGroup: 'B+',
        diagnosis: 'Myocardial Infarction',
        doctor: 'Dr. Ananya Singh',
        lastVisit: '2026-03-18',
        status: 'Critical',
    },
    {
        id: '4',
        name: 'Sneha Reddy',
        age: 45,
        gender: 'Female',
        bloodGroup: 'AB+',
        diagnosis: 'Hypertension',
        doctor: 'Dr. Meera Patel',
        lastVisit: '2026-02-20',
        status: 'Inactive',
    },
    {
        id: '5',
        name: 'Vikram Joshi',
        age: 62,
        gender: 'Male',
        bloodGroup: 'O-',
        diagnosis: 'Chronic Kidney Disease',
        doctor: 'Dr. Ananya Singh',
        lastVisit: '2026-03-17',
        status: 'Critical',
    },
];

let nextId = 6;

// ──────────────────────────────────────────────
// Mock API — returns Promises so the swap to
// real api.get/post/put/delete is seamless
// ──────────────────────────────────────────────
const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));

export const mockApi = {
    // Auth
    login: async (email, password) => {
        await delay(500);
        if (email === 'admin@hospital.com' && password === 'admin123') {
            return {
                data: {
                    token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwicm9sZSI6ImFkbWluIn0.mock-signature',
                    user: { id: 1, name: 'Admin', email: 'admin@hospital.com', role: 'admin' },
                },
            };
        }
        throw { response: { status: 401, data: { message: 'Invalid email or password' } } };
    },

    // Patients CRUD
    getPatients: async () => {
        await delay();
        return { data: [...patients] };
        // Real: return api.get('/patients');
    },

    getPatient: async (id) => {
        await delay();
        const patient = patients.find((p) => p.id === id);
        if (!patient) throw { response: { status: 404, data: { message: 'Patient not found' } } };
        return { data: { ...patient } };
        // Real: return api.get(`/patients/${id}`);
    },

    createPatient: async (data) => {
        await delay();
        const newPatient = { ...data, id: String(nextId++) };
        patients.push(newPatient);
        return { data: newPatient };
        // Real: return api.post('/patients', data);
    },

    updatePatient: async (id, data) => {
        await delay();
        const idx = patients.findIndex((p) => p.id === id);
        if (idx === -1) throw { response: { status: 404, data: { message: 'Patient not found' } } };
        patients[idx] = { ...patients[idx], ...data, id };
        return { data: patients[idx] };
        // Real: return api.put(`/patients/${id}`, data);
    },

    deletePatient: async (id) => {
        await delay();
        const idx = patients.findIndex((p) => p.id === id);
        if (idx === -1) throw { response: { status: 404, data: { message: 'Patient not found' } } };
        patients.splice(idx, 1);
        return { data: { message: 'Patient deleted successfully' } };
        // Real: return api.delete(`/patients/${id}`);
    },
};

export default api;
