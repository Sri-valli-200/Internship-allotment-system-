import "../css/TopCompanies.css"
import { useNavigate } from "react-router-dom";

function TopCompanies() {

    const navigate = useNavigate();

    const companies = [
        {
            name: "Microsoft",
            location: "Hyderabad",
            openings: 25
        },
        {
            name: "Google",
            location: "Bangalore",
            openings: 18
        },
        {
            name: "Amazon",
            location: "Hyderabad",
            openings: 20
        },
        {
            name: "Deloitte",
            location: "Pune",
            openings: 15
        },
        {
            name: "Infosys",
            location: "Mysore",
            openings: 30
        },
        {
            name: "TCS",
            location: "Chennai",
            openings: 28
        }
    ];

    return (

        <section className="py-5">

            <div className="container">

                <h2 className="text-center fw-bold mb-5">
                    Top Companies Hiring
                </h2>

                <div className="row">

                    {companies.map((company, index) => (

                        <div className="col-md-4 mb-4" key={index}>

                            <div className="card shadow border-0 h-100">

                                <div className="card-body text-center">

                                    <h4>{company.name}</h4>

                                    <p className="text-muted">
                                        📍 {company.location}
                                    </p>

                                    <h6 className="text-success">
                                        {company.openings} Open Positions
                                    </h6>

                                    <button onClick={() => navigate(`/company/${company.name}/jobs`)}>
                                        View Jobs
                                    </button>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </section>

    );
}

export default TopCompanies;