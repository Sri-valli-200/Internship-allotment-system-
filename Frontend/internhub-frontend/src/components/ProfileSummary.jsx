import "../css/ProfileSummary.css";
import { useNavigate } from "react-router-dom";

function ProfileSummary() {

  const navigate = useNavigate();

  return (
    <div className="profile-summary">

      <img
        src="https://i.pravatar.cc/150?img=32"
        alt="Student"
        className="profile-img"
      />

      <h4>Kummari Gouthami</h4>

      <p className="text-muted">
        B.Tech - CSE (Data Science)
      </p>

      <hr />

      <div className="profile-info">

        <p>
          <strong>College</strong>
          <br />
          Malla Reddy University
        </p>

        <p>
          <strong>CGPA</strong>
          <br />
          8.35
        </p>

        <p>
          <strong>Skills</strong>
          <br />
          Java, Spring Boot, React, MySQL
        </p>

      </div>

      <h6 className="mt-4">
        Profile Completion
      </h6>

      <div className="progress">

        <div
          className="progress-bar bg-success"
          style={{ width: "80%" }}
        >
          80%
        </div>

      </div>

      <button
        className="btn btn-primary w-100 mt-4"
        onClick={() => navigate("/student/profile")}
      >
        Edit Profile
      </button>

    </div>
  );
}

export default ProfileSummary;