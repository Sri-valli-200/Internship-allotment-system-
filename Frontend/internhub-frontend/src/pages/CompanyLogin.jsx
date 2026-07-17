import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginCompany } from "../api/companyApi";

function CompanyLogin() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            const response = await loginCompany({
                email,
                password
            });

            alert("Login Successful");

            console.log(response.data);

            navigate("/company-dashboard");

        } catch (error) {

            console.log(error);

            alert("Invalid Email or Password");

        }

    };

    return (

        <div className="container mt-5">

            <div className="card shadow p-4">

                <h2 className="text-center mb-4">
                    Company Login
                </h2>

                <form onSubmit={handleLogin}>

                    <input
                        className="form-control mb-3"
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e)=>setEmail(e.target.value)}
                        required
                    />

                    <input
                        className="form-control mb-3"
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e)=>setPassword(e.target.value)}
                        required
                    />

                    <button
                        className="btn btn-success w-100"
                        type="submit"
                    >
                        Login
                    </button>

                </form>

            </div>

        </div>

    );

}

export default CompanyLogin;