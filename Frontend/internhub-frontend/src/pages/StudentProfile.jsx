import React, { useState } from "react";

function StudentProfile() {
  const [editing, setEditing] = useState(false);

  const [profile, setProfile] = useState(
    JSON.parse(localStorage.getItem("profile")) || {
      image: "https://i.pravatar.cc/150?img=32",
      name: "Kummari Gouthami",
      email: "gouthami@example.com",
      phone: "9876543210",
      college: "XYZ Engineering College",
      course: "B.Tech CSE (Data Science)",
      about: "Passionate about software development.",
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

    setEditing(false);

    alert("Profile updated successfully!");
  };

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "30px auto",
        padding: "30px",
        border: "1px solid #ddd",
        borderRadius: "15px",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <img
          src={profile.image}
          alt="Profile"
          width="150"
          height="150"
          style={{
            borderRadius: "50%",
            objectFit: "cover",
          }}
        />

        {editing && (
          <>
            <br />
            <br />
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
            />
          </>
        )}
      </div>

      <br />

      {editing ? (
        <>
          <input
            name="name"
            value={profile.name}
            onChange={handleChange}
            placeholder="Name"
            style={inputStyle}
          />

          <input
            name="email"
            value={profile.email}
            onChange={handleChange}
            placeholder="Email"
            style={inputStyle}
          />

          <input
            name="phone"
            value={profile.phone}
            onChange={handleChange}
            placeholder="Phone"
            style={inputStyle}
          />

          <input
            name="college"
            value={profile.college}
            onChange={handleChange}
            placeholder="College"
            style={inputStyle}
          />

          <input
            name="course"
            value={profile.course}
            onChange={handleChange}
            placeholder="Course"
            style={inputStyle}
          />

          <textarea
            name="about"
            value={profile.about}
            onChange={handleChange}
            placeholder="About"
            style={textareaStyle}
          />

          <button onClick={saveProfile}>
            Save Changes
          </button>
        </>
      ) : (
        <>
          <h2>{profile.name}</h2>
          <p>{profile.email}</p>
          <p>{profile.phone}</p>
          <p>{profile.college}</p>
          <p>{profile.course}</p>

          <h3>About</h3>
          <p>{profile.about}</p>

          <button onClick={() => setEditing(true)}>
            Edit Profile
          </button>
        </>
      )}
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "15px",
};

const textareaStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "15px",
  height: "100px",
};

export default StudentProfile;