import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8080/api/student",
    headers: {
        "Content-Type": "application/json",
    },
});

// Get all students
export const getStudents = () => api.get("/");

// Get student by ID
export const getStudent = (id) => api.get(`/${id}`);

// Register student
export const addStudent = (student) => api.post("/", student);

// Update student
export const updateStudent = (id, student) =>
    api.put(`/${id}`, student);

// Delete student
export const deleteStudent = (id) =>
    api.delete(`/${id}`);

// Login student
export const loginStudent = (student) =>
    api.post("/login", student);