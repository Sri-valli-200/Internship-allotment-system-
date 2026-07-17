import React, { useState } from "react";

function EditProfile() {
  const savedProfile = JSON.parse(localStorage.getItem("profile"));

  const [profile, setProfile] = useState(
    savedProfile || {
      image: "https://i.pravatar.cc/150?img=32",
      name: "Kummari Gouthami",
      email: "gouthami@example.com",
      phone: "",
      college: "",
      course: "",
      skills: "",
      about: "",
      linkedin: "",
      github: "",
      portfolio: "",
    }
  );

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onloadend = () => {
        setProfile({
          ...profile,
          image: reader.result,
        });
      };

      reader.readAsDataURL(file);
    }
  };

  const saveProfile = () => {
    localStorage.setItem(
      "profile",
      JSON.stringify(profile)
    );

    alert("Profile updated successfully!");
  };

  return (
    <div style={{ padding: "30px", maxWidth: "700px", margin: "auto" }}>
      <h1>Edit Profile</h1>

      <div style={{ textAlign: "center" }}>
        <img
          src={profile.image}
          alt="Profile"
          width="150"
          height="150"
          style={{
            borderRadius: "50%",
            objectFit: "cover",
            marginBottom: "20px",
          }}
        />

        <br />

        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
        />
      </div>

      <br />

      <input
        type="text"
        name="name"
        placeholder="Name"
        value={profile.name}
        onChange={handleChange}
        style={inputStyle}
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={profile.email}
        onChange={handleChange}
        style={inputStyle}
      />

      <input
        type="text"
        name="phone"
        placeholder="Phone Number"
        value={profile.phone}
        onChange={handleChange}
        style={inputStyle}
      />

      <input
        type="text"
        name="college"
        placeholder="College Name"
        value={profile.college}
        onChange={handleChange}
        style={inputStyle}
      />

      <input
        type="text"
        name="course"
        placeholder="Course"
        value={profile.course}
        onChange={handleChange}
        style={inputStyle}
      />

      <input
        type="text"
        name="skills"
        placeholder="Skills (comma separated)"
        value={profile.skills}
        onChange={handleChange}
        style={inputStyle}
      />

      <textarea
        name="about"
        placeholder="About Me"
        value={profile.about}
        onChange={handleChange}
        style={textareaStyle}
      />

      <input
        type="text"
        name="linkedin"
        placeholder="LinkedIn URL"
        value={profile.linkedin}
        onChange={handleChange}
        style={inputStyle}
      />

      <input
        type="text"
        name="github"
        placeholder="GitHub URL"
        value={profile.github}
        onChange={handleChange}
        style={inputStyle}
      />

      <input
        type="text"
        name="portfolio"
        placeholder="Portfolio Website"
        value={profile.portfolio}
        onChange={handleChange}
        style={inputStyle}
      />

      <button onClick={saveProfile} style={buttonStyle}>
        Save Changes
      </button>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "8px",
  border: "1px solid #ccc",
};

const textareaStyle = {
  width: "100%",
  height: "120px",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "8px",
  border: "1px solid #ccc",
};

const buttonStyle = {
  padding: "12px 20px",
  border: "none",
  borderRadius: "8px",
  backgroundColor: "#007bff",
  color: "white",
  cursor: "pointer",
};

export default EditProfile;