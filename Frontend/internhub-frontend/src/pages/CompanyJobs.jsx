import { useParams } from "react-router-dom";
import "../css/CompanyJobs.css";
function CompanyJobs() {

  const { companyName } = useParams();

  const jobs = {
    Microsoft: [
      {
        title: "Software Development Intern",
        location: "Hyderabad",
        skills: "Java, React, SQL"
      },
      {
        title: "AI Research Intern",
        location: "Bangalore",
        skills: "Python, Machine Learning"
      }
    ],

    Google: [
      {
        title: "Frontend Intern",
        location: "Bangalore",
        skills: "React, JavaScript"
      },
      {
        title: "Data Analyst Intern",
        location: "Bangalore",
        skills: "Python, Data Analytics"
      }
    ],

    Amazon: [
      {
        title: "Cloud Intern",
        location: "Hyderabad",
        skills: "AWS, Java"
      }
    ],

    Deloitte: [
      {
        title: "Technology Intern",
        location: "Pune",
        skills: "Java, SQL"
      }
    ],

    Infosys: [
      {
        title: "Software Engineer Intern",
        location: "Mysore",
        skills: "Java, Spring Boot"
      }
    ],

    TCS: [
      {
        title: "Graduate Intern",
        location: "Chennai",
        skills: "Java, Python"
      }
    ]
  };


  const companyJobs = jobs[companyName] || [];


  return (
    <div style={{padding:"40px"}}>

      <h1>{companyName} Internships</h1>

      {
        companyJobs.length === 0 ? (
          <h3>No internships available</h3>
        )
        :
        (
          companyJobs.map((job,index)=>(
            
            <div 
              key={index}
              style={{
                background:"#fff",
                padding:"20px",
                margin:"20px",
                borderRadius:"10px",
                boxShadow:"0 4px 10px #ccc"
              }}
            >

              <h2>{job.title}</h2>

              <p>📍 {job.location}</p>

              <p>Skills: {job.skills}</p>


              <button>
                Apply Now
              </button>


            </div>

          ))
        )
      }


    </div>
  )
}

export default CompanyJobs;