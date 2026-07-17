import { useState } from "react";

function Internships() {
  const [search, setSearch] = useState("");

  const internships = [
    {
      title: "Frontend Developer Intern",
      company: "Tech Solutions Pvt Ltd",
      location: "Hyderabad, India",
      duration: "6 Months",
      stipend: "₹20,000 / month",
      skills: ["HTML", "CSS", "JavaScript", "React"],
      description:
        "Work on modern websites and responsive user interfaces using frontend technologies.",
    },
    {
      title: "Java Developer Intern",
      company: "Code World",
      location: "Bangalore, India",
      duration: "3 Months",
      stipend: "₹15,000 / month",
      skills: ["Java", "Spring Boot", "SQL"],
      description:
        "Work on backend applications and develop real-world Java projects.",
    },
    {
      title: "Python Developer Intern",
      company: "Innovate Technologies",
      location: "Chennai, India",
      duration: "6 Months",
      stipend: "₹18,000 / month",
      skills: ["Python", "Django", "SQL"],
      description:
        "Develop backend applications using Python and modern frameworks.",
    },
    {
      title: "Data Science Intern",
      company: "Data Analytics India",
      location: "Remote",
      duration: "4 Months",
      stipend: "₹25,000 / month",
      skills: ["Python", "Pandas", "Machine Learning"],
      description:
        "Analyze data and build machine learning models for real-world problems.",
    },
    {
      title: "UI/UX Design Intern",
      company: "Creative Studio",
      location: "Mumbai, India",
      duration: "3 Months",
      stipend: "₹12,000 / month",
      skills: ["Figma", "UI Design", "UX Research"],
      description:
        "Design attractive and user-friendly digital experiences.",
    },
    {
      title: "Digital Marketing Intern",
      company: "Growth Marketing Agency",
      location: "Delhi, India",
      duration: "3 Months",
      stipend: "₹10,000 / month",
      skills: ["SEO", "Social Media", "Content Marketing"],
      description:
        "Work on marketing campaigns and help businesses grow online.",
    },
  ];

  const filteredInternships = internships.filter(
    (internship) =>
      internship.title.toLowerCase().includes(search.toLowerCase()) ||
      internship.company.toLowerCase().includes(search.toLowerCase()) ||
      internship.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="internships-page">

      <div className="internships-header">
        <h1>Latest Internships</h1>

        <p>
          Find the best internship opportunities and start your career journey.
        </p>

        <input
          type="text"
          placeholder="Search internships, companies or locations..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="internships-container">

        {filteredInternships.length > 0 ? (
          filteredInternships.map((internship, index) => (

            <div className="internship-card" key={index}>

              <div className="card-top">
                <span className="internship-badge">
                  Internship
                </span>

                <span className="location">
                  📍 {internship.location}
                </span>
              </div>

              <h2>{internship.title}</h2>

              <h3>{internship.company}</h3>

              <div className="internship-info">

                <span>⏱ {internship.duration}</span>

                <span>💰 {internship.stipend}</span>

              </div>

              <p className="description">
                {internship.description}
              </p>

              <div className="skills">

                {internship.skills.map((skill, skillIndex) => (

                  <span key={skillIndex}>
                    {skill}
                  </span>

                ))}

              </div>

              <button className="view-jobs-btn">
                View Details
              </button>

              <button className="apply-btn">
                Apply Now
              </button>

            </div>

          ))
        ) : (

          <div className="no-results">
            <h2>No internships found</h2>

            <p>
              Try searching with another internship name or company.
            </p>
          </div>

        )}

      </div>

    </div>
  );
}

export default Internships;