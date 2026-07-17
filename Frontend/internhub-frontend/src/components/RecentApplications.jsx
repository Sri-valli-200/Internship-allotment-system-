import "../css/RecentApplications.css";

function RecentApplications() {

  const applications = [
    {
      company: "Microsoft",
      role: "Java Full Stack Intern",
      date: "10 Jul 2026",
      status: "Under Review"
    },
    {
      company: "Google",
      role: "Software Engineer Intern",
      date: "08 Jul 2026",
      status: "Selected"
    },
    {
      company: "Amazon",
      role: "React Developer Intern",
      date: "05 Jul 2026",
      status: "Applied"
    },
    {
      company: "Infosys",
      role: "Backend Developer Intern",
      date: "03 Jul 2026",
      status: "Rejected"
    }
  ];

  return (
    <div className="recent-applications mt-5">

      <h3 className="mb-4 fw-bold">
        Recent Applications
      </h3>

      <div className="table-responsive">

        <table className="table table-hover align-middle">

          <thead>

            <tr>
              <th>Company</th>
              <th>Role</th>
              <th>Date</th>
              <th>Status</th>
            </tr>

          </thead>

          <tbody>

            {applications.map((app, index) => (

              <tr key={index}>

                <td>{app.company}</td>

                <td>{app.role}</td>

                <td>{app.date}</td>

                <td>

                  <span
                    className={
                      app.status === "Selected"
                        ? "badge bg-success"
                        : app.status === "Rejected"
                        ? "badge bg-danger"
                        : app.status === "Applied"
                        ? "badge bg-primary"
                        : "badge bg-warning text-dark"
                    }
                  >
                    {app.status}
                  </span>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default RecentApplications;