import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8080/api/company",
    headers: {
        "Content-Type": "application/json",
    },
});

// Get all companies
export const getCompanies = () => api.get("/");

// Get company by ID
export const getCompany = (id) => api.get(`/${id}`);

// Register company
export const addCompany = (company) => api.post("/", company);

// Update company
export const updateCompany = (id, company) =>
    api.put(`/${id}`, company);

// Delete company
export const deleteCompany = (id) =>
    api.delete(`/${id}`);

// Login company
export const loginCompany = (company) =>
    api.post("/login", company);