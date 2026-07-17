import { useEffect, useState } from "react";
import API from "../services/api";
import InternshipCard from "./InternshipCard";

function InternshipSection() {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    API.get("/internships/all")
      .then((response) => {
        setInternships(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);

        setError("Unable to load internships.");

        // Dummy internships if backend is empty or unavailable
        setInternships([
  {
    id: 1,
    title: "Frontend Developer Intern",
    companyName: "Microsoft",
    location: "Hyderabad",
    stipend: "₹15,000/month",
    duration: "6 Months",
  },
  {
    id: 2,
    title: "Java Full Stack Intern",
    companyName: "Google",
    location: "Bangalore",
    stipend: "₹20,000/month",
    duration: "4 Months",
  },
  {
    id: 3,
    title: "Data Science Intern",
    companyName: "Amazon",
    location: "Hyderabad",
    stipend: "₹18,000/month",
    duration: "6 Months",
  },
  {
    id: 4,
    title: "Backend Developer Intern",
    companyName: "Infosys",
    location: "Pune",
    stipend: "₹12,000/month",
    duration: "5 Months",
  },
  {
    id: 5,
    title: "Python Developer Intern",
    companyName: "TCS",
    location: "Chennai",
    stipend: "₹10,000/month",
    duration: "6 Months",
  },
  {
    id: 6,
    title: "Machine Learning Intern",
    companyName: "Wipro",
    location: "Bangalore",
    stipend: "₹18,000/month",
    duration: "6 Months",
  },
  {
    id: 7,
    title: "UI/UX Designer Intern",
    companyName: "Adobe",
    location: "Noida",
    stipend: "₹22,000/month",
    duration: "3 Months",
  },
  {
    id: 8,
    title: "Cloud Computing Intern",
    companyName: "IBM",
    location: "Hyderabad",
    stipend: "₹20,000/month",
    duration: "6 Months",
  },
  {
    id: 9,
    title: "DevOps Intern",
    companyName: "Accenture",
    location: "Mumbai",
    stipend: "₹17,000/month",
    duration: "5 Months",
  },
  {
    id: 10,
    title: "Cyber Security Intern",
    companyName: "Capgemini",
    location: "Pune",
    stipend: "₹19,000/month",
    duration: "6 Months",
  },
  {
    id: 11,
    title: "React Developer Intern",
    companyName: "Zoho",
    location: "Chennai",
    stipend: "₹16,000/month",
    duration: "4 Months",
  },
  {
    id: 12,
    title: "Mobile App Developer Intern",
    companyName: "Flipkart",
    location: "Bangalore",
    stipend: "₹21,000/month",
    duration: "5 Months",
  },
  {
    id: 13,
    title: "AI Engineer Intern",
    companyName: "OpenAI",
    location: "Remote",
    stipend: "₹30,000/month",
    duration: "6 Months",
  },
  {
    id: 14,
    title: "Software Testing Intern",
    companyName: "Cognizant",
    location: "Hyderabad",
    stipend: "₹11,000/month",
    duration: "4 Months",
  },
  {
    id: 15,
    title: "Blockchain Developer Intern",
    companyName: "Tech Mahindra",
    location: "Pune",
    stipend: "₹25,000/month",
    duration: "6 Months",
  },
]);

        setLoading(false);
      });
  }, []);

  return (
    <section className="py-5 bg-light">
      <div className="container">
        <h2 className="text-center mb-5 fw-bold">
          Latest Internships
        </h2>

        {loading ? (
          <div className="text-center">
            <h4>Loading internships...</h4>
          </div>
        ) : internships.length > 0 ? (
          <div className="row">
            {internships.map((internship) => (
              <div
                className="col-md-4 mb-4"
                key={internship.id}
              >
                <InternshipCard internship={internship} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center">
            <h4>No internships available currently.</h4>
          </div>
        )}

        {error && (
          <div className="text-center mt-3 text-danger">
            {error}
          </div>
        )}
      </div>
    </section>
  );
}

export default InternshipSection;