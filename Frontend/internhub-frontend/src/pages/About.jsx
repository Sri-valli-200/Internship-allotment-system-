function About() {
    return (
        <div className="container mt-5">

            {/* Page Heading */}
            <div className="text-center mb-5">
                <h1>About InternHub</h1>

                <p className="lead">
                    Connecting students with opportunities and companies
                    with talented future professionals.
                </p>
            </div>

            {/* About InternHub */}
            <div className="row align-items-center mb-5">

                <div className="col-md-6">
                    <h2>What is InternHub?</h2>

                    <p>
                        InternHub is a platform designed to help students and
                        fresh graduates discover internship opportunities and
                        begin their professional careers.
                    </p>

                    <p>
                        We connect talented students with companies, startups,
                        and organizations looking for motivated interns.
                    </p>
                </div>

                <div className="col-md-6">
                    <div className="card shadow-sm p-4">
                        <h3>🚀 Our Mission</h3>

                        <p>
                            Our mission is to make internships easier to find
                            and help students gain real-world experience,
                            practical skills, and valuable industry connections.
                        </p>
                    </div>
                </div>

            </div>

            {/* Features */}
            <h2 className="text-center mb-4">
                Why Choose InternHub?
            </h2>

            <div className="row">

                <div className="col-md-4 mb-4">
                    <div className="card h-100 shadow-sm p-3">
                        <h4>🎓 For Students</h4>

                        <p>
                            Find internships that match your skills, interests,
                            and career goals.
                        </p>
                    </div>
                </div>

                <div className="col-md-4 mb-4">
                    <div className="card h-100 shadow-sm p-3">
                        <h4>🏢 For Companies</h4>

                        <p>
                            Connect with talented students and discover the
                            next generation of skilled professionals.
                        </p>
                    </div>
                </div>

                <div className="col-md-4 mb-4">
                    <div className="card h-100 shadow-sm p-3">
                        <h4>💼 Career Growth</h4>

                        <p>
                            Gain practical experience and build the skills
                            needed for a successful career.
                        </p>
                    </div>
                </div>

            </div>

            {/* Our Vision */}
            <div className="text-center mt-5 mb-5">

                <h2>Our Vision</h2>

                <p className="lead">
                    To create a world where every student can easily discover
                    opportunities, gain experience, and build a successful career.
                </p>

            </div>

        </div>
    );
}

export default About;