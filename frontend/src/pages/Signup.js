import { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

function Signup() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleSignup = async () => {

        try {

            await API.post("/auth/signup", {
                name,
                email,
                password
            });

            alert("Signup successful");

            navigate("/");

        } catch (error) {

            alert("Signup failed");

        }

    };

    return (

        <div className="min-h-screen flex items-center justify-center bg-gray-100">

            <div className="bg-white p-8 rounded shadow-md w-96">

                <h2 className="text-2xl font-bold mb-6 text-center">
                    Signup
                </h2>

                <input
                    className="border w-full px-3 py-2 mb-3 rounded"
                    placeholder="Name"
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    className="border w-full px-3 py-2 mb-3 rounded"
                    placeholder="Email"
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    className="border w-full px-3 py-2 mb-4 rounded"
                    type="password"
                    placeholder="Password"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    onClick={handleSignup}
                    className="bg-green-500 text-white w-full py-2 rounded hover:bg-green-600"
                >
                    Signup
                </button>

                <p
                    className="text-center mt-4 text-blue-500 cursor-pointer"
                    onClick={() => navigate("/")}
                >
                    Already have account? Login
                </p>

            </div>

        </div>

    );

}

export default Signup;
