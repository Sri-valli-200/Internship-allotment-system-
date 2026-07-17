import "../css/InternshipCard.css"
import { useNavigate } from "react-router-dom";

function InternshipCard({ internship }) {

    const navigate = useNavigate();

    return (
        <div className="card internship-card shadow">

            <div className="card-body">

                <h4>{internship.title}</h4>

                <h6 className="company-name">
                    {internship.companyName}
                </h6>

                <p>📍 {internship.location}</p>

                <p>💰 ₹{internship.stipend}</p>

                <p>💻 {internship.mode}</p>

                <p>⏳ {internship.duration}</p>

                <button className="btn btn-primary"onClick={() => navigate(`/apply/${internship.id}`)}>
                    Apply Now
                </button>

            </div>

        </div>
    );
}

export default InternshipCard;