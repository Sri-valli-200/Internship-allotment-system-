import "../css/DashboardNavbar.css";

function DashboardNavbar() {
  return (
    <div className="dashboard-navbar">

      <div className="search-box">
        <i className="bi bi-search"></i>

        <input
          type="text"
          placeholder="Search internships..."
        />
      </div>

      <div className="right-section">

        <i className="bi bi-bell-fill notification"></i>

        <div className="profile">

          <img
            src="https://i.pravatar.cc/45"
            alt="profile"
          />

          <span>Gouthami</span>

        </div>

      </div>

    </div>
  );
}

export default DashboardNavbar;