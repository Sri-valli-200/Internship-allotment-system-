import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addCompany } from "../api/companyApi";

function CompanyRegister() {

    const navigate = useNavigate();

    const [companyName, setCompanyName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [location, setLocation] = useState("");
    const [website, setWebsite] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const company = {
            companyName,
            email,
            password,
            location,
            website
        };

        try {
            setLoading(true);

            await addCompany(company);

            alert("Company Registered Successfully!");

            setCompanyName("");
            setEmail("");
            setPassword("");
            setLocation("");
            setWebsite("");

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
                    Company Registration
                </h2>

                <form onSubmit={handleSubmit}>

                    <input
                        className="form-control mb-3"
                        type="text"
                        placeholder="Company Name"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        required
                    />

                    <input
                        className="form-control mb-3"
                        type="email"
                        placeholder="Company Email"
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
                        placeholder="Location"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        required
                    />

                    <input
                        className="form-control mb-4"
                        type="url"
                        placeholder="Website"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                    />

                    <button
                        className="btn btn-success w-100"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Registering..." : "Register Company"}
                    </button>

                </form>

            </div>
        </div>
    );
}

export default CompanyRegister;