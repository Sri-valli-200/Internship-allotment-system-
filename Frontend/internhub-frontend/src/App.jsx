import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import StudentLogin from "./pages/StudentLogin";
import StudentRegister from "./pages/StudentRegister";
import CompanyLogin from "./pages/CompanyLogin";
import CompanyRegister from "./pages/CompanyRegister";
import Internships from "./pages/Internships";
import Companies from "./pages/Companies";
import About from "./pages/About";
import StudentDashboard from "./pages/StudentDashboard";
import ApplyInternship from "./pages/ApplyInternship";
import CompanyDashboard from "./pages/CompanyDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import EditProfile from "./pages/EditProfile";
import StudentProfile from "./pages/StudentProfile";
import JobDetails from "./pages/JobDetails";
import CompanyJobs from "./pages/CompanyJobs";

function App() {
  return (
    <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/student-login" element={<StudentLogin />} />
      <Route path="/student-register" element={<StudentRegister />} />

      <Route path="/company-login" element={<CompanyLogin />} />
      <Route path="/company-register" element={<CompanyRegister />} />

      <Route path="/internships" element={<Internships />} />
      <Route path="/companies" element={<Companies />} />

      <Route path="/about" element={<About />} />

      <Route path="/student-dashboard" element={<StudentDashboard />} />

      {/* Updated Apply Route */}
      <Route path="/apply/:id" element={<ApplyInternship />} />

      <Route path="/company-dashboard" element={<CompanyDashboard />} />

      <Route path="/admin-dashboard" element={<AdminDashboard />} />

      <Route path="/edit-profile" element={<EditProfile />} />

      <Route path="/student/profile" element={<StudentProfile />} />

      <Route path="/job-details/:id" element={<JobDetails />} />

      <Route path="/company/:companyName/jobs" element={<CompanyJobs />} />


    </Routes>
  );
}

export default App;