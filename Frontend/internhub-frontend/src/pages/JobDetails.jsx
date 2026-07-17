import React from "react";
import { useParams } from "react-router-dom";

function JobDetails() {

  const { id } = useParams();

  const jobs = [
    {
      id: 1,
      title: "Frontend Developer Intern",
      company: "Tech Solutions Pvt Ltd",
      location: "Hyderabad",
      duration: "3 Months",
      stipend: "₹10,000/month",
      skills: "React, JavaScript, HTML, CSS",
      description:
        "Work on frontend development projects and build modern user interfaces."
    },
    {
      id: 2,
      title: "Java Developer Intern",
      company: "Code World",
      location: "Bangalore",
      duration: "6 Months",
      stipend: "₹15,000/month",
      skills: "Java, Spring Boot, MySQL",
      description:
        "Develop backend applications using Java technologies."
    }
  ];


  const job = jobs.find((item) => item.id === Number(id));


  if (!job) {
    return <h2>Job Not Found</h2>;
  }


  return (
    <div className="job-details">

      <h1>{job.title}</h1>

      <h3>{job.company}</h3>

      <p><b>Location:</b> {job.location}</p>

      <p><b>Duration:</b> {job.duration}</p>

      <p><b>Stipend:</b> {job.stipend}</p>

      <p><b>Required Skills:</b> {job.skills}</p>

      <p>
        <b>Description:</b> {job.description}
      </p>


      <button>
        Apply Now
      </button>

    </div>
  );
}

export default JobDetails;