import "../css/RecommendedInternships.css";

function RecommendedInternships() {

    const internships = [

        {
            company: "Microsoft",
            role: "Java Full Stack Intern",
            location: "Hyderabad",
            stipend: "₹25,000",
            duration: "6 Months"
        },

        {
            company: "Google",
            role: "Software Engineer Intern",
            location: "Bangalore",
            stipend: "₹40,000",
            duration: "6 Months"
        },

        {
            company: "Amazon",
            role: "React Developer Intern",
            location: "Chennai",
            stipend: "₹30,000",
            duration: "4 Months"
        }

    ];

    return (

        <div className="recommended-section">

            <h3 className="fw-bold mb-4">
                Recommended Internships
            </h3>

            <div className="row">

                {internships.map((item, index) => (

                    <div className="col-lg-4 mb-4" key={index}>

                        <div className="internship-card">

                            <div className="company-logo">

                                {item.company.charAt(0)}

                            </div>

                            <h5>{item.role}</h5>

                            <h6 className="text-primary">
                                {item.company}
                            </h6>

                            <p>📍 {item.location}</p>

                            <p>💰 {item.stipend}</p>

                            <p>⏳ {item.duration}</p>

                            <button className="btn btn-primary w-100">
                                Apply Now
                            </button>

                        </div>

                    </div>

                ))}

            </div>

        </div>

    );

}

export default RecommendedInternships;