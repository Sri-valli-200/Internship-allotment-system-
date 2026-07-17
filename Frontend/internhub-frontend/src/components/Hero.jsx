import "../css/Hero.css";
import { useState } from "react";

function Hero() {

  const [search, setSearch] = useState("");

const internships = [
    "Web Development Intern",
    "Frontend Developer Intern",
    "Backend Developer Intern",
    "Full Stack Developer Intern",
    "React Developer Intern",
    "Java Developer Intern",
    "Python Developer Intern",
    "Data Science Intern",
    "Machine Learning Intern",
    "UI/UX Design Intern",
    "Digital Marketing Intern",
    "Software Testing Intern"
];

const suggestions = internships
    .filter((internship) =>
        internship.toLowerCase().includes(search.toLowerCase())
    )
    .slice(0, 5);

  return (
    <section className="hero">
      <div className="container">

        <div className="row align-items-center">

          <div className="col-md-6">

            <h1 className="display-4 fw-bold">
              Find Your Dream Internship
            </h1>

            <p className="lead mt-3">
              Explore internships from top companies across India.
            </p>

            <div className="search-wrapper">

    <div className="search-box">

        <input
            type="text"
            placeholder="Search internships..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
        />

        <button>
            Search
        </button>

    </div>

    {/* Search Suggestions */}
    {search && suggestions.length > 0 && (

        <div className="suggestions-box">

            {suggestions.map((internship, index) => (

                <div
                    key={index}
                    className="suggestion-item"
                    onClick={() => setSearch(internship)}
                >
                    🔍 {internship}
                </div>

            ))}

        </div>

    )}

</div>

          </div>

          <div className="col-md-6 text-center">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=700"
              className="img-fluid rounded"
              alt="Students"
            />
          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;

