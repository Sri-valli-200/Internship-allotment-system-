function Companies() {

    const companies = [
        {
            name: "TCS",
            industry: "Information Technology",
            location: "Hyderabad",
            internships: "25+ Internship Opportunities"
        },
        {
            name: "Infosys",
            industry: "Information Technology",
            location: "Bengaluru / Hyderabad",
            internships: "20+ Internship Opportunities"
        },
        {
            name: "Microsoft",
            industry: "Technology",
            location: "Hyderabad / Remote",
            internships: "15+ Internship Opportunities"
        },
        {
            name: "Google",
            industry: "Technology",
            location: "Bengaluru / Remote",
            internships: "18+ Internship Opportunities"
        },
        {
            name: "Deloitte",
            industry: "Consulting & Technology",
            location: "Hyderabad",
            internships: "20+ Internship Opportunities"
        },
        {
            name: "Accenture",
            industry: "IT Services & Consulting",
            location: "Hyderabad / Bengaluru",
            internships: "30+ Internship Opportunities"
        },
        {
            name: "Amazon",
            industry: "E-Commerce & Technology",
            location: "Hyderabad / Bengaluru",
            internships: "22+ Internship Opportunities"
        },
        {
            name: "Wipro",
            industry: "IT Services",
            location: "Hyderabad",
            internships: "18+ Internship Opportunities"
        },
        {
            name: "HCLTech",
            industry: "Technology & IT Services",
            location: "Noida / Hyderabad",
            internships: "15+ Internship Opportunities"
        },
        {
            name: "Flipkart",
            industry: "E-Commerce & Technology",
            location: "Bengaluru / Remote",
            internships: "12+ Internship Opportunities"
        },
        {
            name: "Zoho",
            industry: "Software & Technology",
            location: "Chennai / Remote",
            internships: "10+ Internship Opportunities"
        },
        {
            name: "IBM",
            industry: "Technology & Cloud Computing",
            location: "Bengaluru / Hyderabad",
            internships: "20+ Internship Opportunities"
        }
    ];

    return (
        <div className="container mt-5">

            <h2 className="text-center mb-4">
                Top Companies
            </h2>

            <div className="row">

                {companies.map((company, index) => (

                    <div
                        className="col-md-4 mb-4"
                        key={index}
                    >

                        <div className="card h-100 shadow-sm">

                            <div className="card-body">

                                <h4 className="card-title">
                                    {company.name}
                                </h4>

                                <p>
                                    <strong>Industry:</strong>{" "}
                                    {company.industry}
                                </p>

                                <p>
                                    <strong>Location:</strong>{" "}
                                    {company.location}
                                </p>

                                <p>
                                    {company.internships}
                                </p>

                                <button className="btn btn-primary">
                                    View Internships
                                </button>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default Companies;