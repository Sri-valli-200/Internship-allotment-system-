import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8080/api/internship",
    headers: {
        "Content-Type": "application/json",
    },
});

// Get all internships
export const getInternships = () => api.get("/");

// Get internship by ID
export const getInternship = (id) => api.get(`/${id}`);

// Add internship
export const addInternship = (internship) =>
    api.post("/", internship);

// Update internship
export const updateInternship = (id, internship) =>
    api.put(`/${id}`, internship);

// Delete internship
export const deleteInternship = (id) =>
    api.delete(`/${id}`);