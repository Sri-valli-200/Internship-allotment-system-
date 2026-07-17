import DashboardSidebar from "../components/DashboardSidebar";
import DashboardNavbar from "../components/DashboardNavbar";

import "../css/Dashboard.css";

function CompanyDashboard() {
  return (
    <div className="dashboard">

      {/* Sidebar */}
      <DashboardSidebar />

      {/* Main Content */}
      <div className="dashboard-content">

        {/* Navbar */}
        <DashboardNavbar />

        {/* Dashboard Body */}
        <div className="container-fluid p-4">

          <h2 className="fw-bold">
            Welcome Company 👋
          </h2>

          <p className="text-muted mb-4">
            Manage your internships, students, and applications here.
          </p>


          <div className="row">

            {/* Total Internships */}
            <div className="col-lg-4">
              <div className="card p-4 shadow-sm">
                <h5>Total Internships</h5>
                <h2>10</h2>
              </div>
            </div>


            {/* Applications */}
            <div className="col-lg-4">
              <div className="card p-4 shadow-sm">
                <h5>Applications Received</h5>
                <h2>25</h2>
              </div>
            </div>


            {/* Selected Students */}
            <div className="col-lg-4">
              <div className="card p-4 shadow-sm">
                <h5>Selected Students</h5>
                <h2>8</h2>
              </div>
            </div>

          </div>


          <div className="mt-4">

            <div className="card p-4 shadow-sm">

              <h4>
                Recent Applications
              </h4>

              <p>
                Student applications will appear here.
              </p>

            </div>

          </div>


        </div>

      </div>

    </div>
  );
}

export default CompanyDashboard;