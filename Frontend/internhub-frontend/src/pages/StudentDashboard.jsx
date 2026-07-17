import DashboardSidebar from "../components/DashboardSidebar";
import DashboardNavbar from "../components/DashboardNavbar";
import DashboardCards from "../components/DashboardCards";
import RecentApplications from "../components/RecentApplications";
import RecommendedInternships from "../components/RecommendedInternships";
import ProfileSummary from "../components/ProfileSummary";
import StudentList from "../components/StudentList";

import "../css/Dashboard.css";

function StudentDashboard() {
  return (
    <div className="dashboard">

      {/* Sidebar */}
      <DashboardSidebar />

      {/* Main Content */}
      <div className="dashboard-content">

        {/* Top Navbar */}
        <DashboardNavbar />

        {/* Dashboard Body */}
        <div className="container-fluid p-4">

          <h2 className="fw-bold">
            Welcome Back 👋
          </h2>

          <p className="text-muted mb-4">
            Here's an overview of your internship activity.
          </p>

          <div className="row">

            {/* Left Section */}
            <div className="col-lg-8">

              <DashboardCards />

              <RecentApplications />

              <RecommendedInternships />

            </div>

            {/* Right Section */}
            <div className="col-lg-4">

              <ProfileSummary />

              <StudentList />

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default StudentDashboard;