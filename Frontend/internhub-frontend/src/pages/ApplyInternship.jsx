import { useState } from "react";

function ApplyInternship() {

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    college: "",
    course: "",
    year: "",
    skills: "",
    github: "",
    linkedin: "",
    resume: null,
    coverLetter: "",
  });

  const [submitted, setSubmitted] = useState(false);


  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };


  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);

    // Show success message
    setSubmitted(true);

    // Clear form after submit
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      college: "",
      course: "",
      year: "",
      skills: "",
      github: "",
      linkedin: "",
      resume: null,
      coverLetter: "",
    });


    // Hide notification after 5 seconds
    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };


  return (
    <div className="container py-5">

      {/* Success Notification */}
      {submitted && (
        <div className="alert alert-success text-center">
          ✅ Internship Application Submitted Successfully!
        </div>
      )}


      <div className="card shadow p-4">

        <h2 className="text-center mb-4">
          Internship Application Form
        </h2>


        <form onSubmit={handleSubmit}>

          <div className="row">


            <div className="col-md-6 mb-3">
              <label>Full Name</label>
              <input
                type="text"
                className="form-control"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>


            <div className="col-md-6 mb-3">
              <label>Email</label>
              <input
                type="email"
                className="form-control"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>


            <div className="col-md-6 mb-3">
              <label>Phone Number</label>
              <input
                type="text"
                className="form-control"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>


            <div className="col-md-6 mb-3">
              <label>College Name</label>
              <input
                type="text"
                className="form-control"
                name="college"
                value={formData.college}
                onChange={handleChange}
                required
              />
            </div>


            <div className="col-md-6 mb-3">
              <label>Course</label>
              <input
                type="text"
                className="form-control"
                name="course"
                value={formData.course}
                onChange={handleChange}
                required
              />
            </div>


            <div className="col-md-6 mb-3">
              <label>Year of Study</label>

              <select
                className="form-control"
                name="year"
                value={formData.year}
                onChange={handleChange}
                required
              >

                <option value="">
                  Select Year
                </option>

                <option>
                  1st Year
                </option>

                <option>
                  2nd Year
                </option>

                <option>
                  3rd Year
                </option>

                <option>
                  4th Year
                </option>

              </select>

            </div>


            <div className="col-md-12 mb-3">
              <label>Skills</label>

              <input
                type="text"
                className="form-control"
                name="skills"
                value={formData.skills}
                placeholder="React, Java, Python..."
                onChange={handleChange}
                required
              />

            </div>


            <div className="col-md-6 mb-3">
              <label>GitHub Profile</label>

              <input
                type="url"
                className="form-control"
                name="github"
                value={formData.github}
                onChange={handleChange}
              />

            </div>


            <div className="col-md-6 mb-3">
              <label>LinkedIn Profile</label>

              <input
                type="url"
                className="form-control"
                name="linkedin"
                value={formData.linkedin}
                onChange={handleChange}
              />

            </div>


            <div className="col-md-12 mb-3">
              <label>Upload Resume</label>

              <input
                type="file"
                className="form-control"
                name="resume"
                onChange={handleChange}
                required
              />

            </div>


            <div className="col-md-12 mb-3">

              <label>
                Cover Letter
              </label>

              <textarea
                className="form-control"
                rows="5"
                name="coverLetter"
                value={formData.coverLetter}
                onChange={handleChange}
              />

            </div>


          </div>


          <button
            type="submit"
            className="btn btn-primary w-100"
          >
            Submit Application
          </button>


        </form>

      </div>

    </div>
  );
}


export default ApplyInternship;