import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addStudent } from "../api/studentApi";

function StudentRegister() {
    const navigate = useNavigate();

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phone, setPhone] = useState("");
    const [branch, setBranch] = useState("");
    const [cgpa, setCgpa] = useState("");
    const [skills, setSkills] = useState("");
    const [college, setCollege] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const student = {
            fullName,
            email,
            password,
            phone,
            branch,
            cgpa: Number(cgpa),
            skills,
            college,
        };

        try {
            setLoading(true);

            await addStudent(student);

            alert("Student Registered Successfully!");

            // Clear form
            setFullName("");
            setEmail("");
            setPassword("");
            setPhone("");
            setBranch("");
            setCgpa("");
            setSkills("");
            setCollege("");

            // Redirect to login page
            navigate("/login");

        } catch (error) {
            console.error("Registration Error:", error);

            if (error.response) {
                alert(error.response.data);
            } else {
                alert("Unable to connect to the server.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-5">
            <div className="card shadow p-4">
                <h2 className="text-center mb-4">
                    Student Registration
                </h2>

                <form onSubmit={handleSubmit}>

                    <input
                        className="form-control mb-3"
                        type="text"
                        placeholder="Full Name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                    />

                    <input
                        className="form-control mb-3"
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <input
                        className="form-control mb-3"
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <input
                        className="form-control mb-3"
                        type="text"
                        placeholder="Phone Number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                    />

                    <input
                        className="form-control mb-3"
                        type="text"
                        placeholder="Branch"
                        value={branch}
                        onChange={(e) => setBranch(e.target.value)}
                        required
                    />

                    <input
                        className="form-control mb-3"
                        type="number"
                        step="0.01"
                        placeholder="CGPA"
                        value={cgpa}
                        onChange={(e) => setCgpa(e.target.value)}
                        required
                    />

                    <input
                        className="form-control mb-3"
                        type="text"
                        placeholder="Skills"
                        value={skills}
                        onChange={(e) => setSkills(e.target.value)}
                        required
                    />

                    <input
                        className="form-control mb-4"
                        type="text"
                        placeholder="College"
                        value={college}
                        onChange={(e) => setCollege(e.target.value)}
                        required
                    />

                    <button
                        className="btn btn-primary w-100"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Registering..." : "Register"}
                    </button>

                </form>
            </div>
        </div>
    );
}

export default StudentRegister;