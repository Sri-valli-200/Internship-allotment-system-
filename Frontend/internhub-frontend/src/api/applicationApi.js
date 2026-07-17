import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8080/api/application",
    headers: {
        "Content-Type": "application/json",
    },
});

// Apply Internship
export const applyInternship = (studentId, internshipId) =>
    api.post(
        `/apply?studentId=${studentId}&internshipId=${internshipId}`
    );

// Get All Applications
export const getAllApplications = () => api.get("/");

// Get Student Applications
export const getStudentApplications = (studentId) =>
    api.get(`/student/${studentId}`);

// Update Status
export const updateApplicationStatus = (id, status) =>
    api.put(`/${id}?status=${status}`);

// Delete Application
export const deleteApplication = (id) =>
    api.delete(`/${id}`);