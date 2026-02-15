import { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleLogin = async () => {

        try {

            const res = await API.post("/auth/login", {
                email,
                password
            });

            localStorage.setItem("token", res.data.token);

            const payload = JSON.parse(atob(res.data.token.split('.')[1]));
            localStorage.setItem("userId", payload.userId);

            navigate("/dashboard");

        } catch (error) {

            alert("Login failed");

        }

    };

    return (

        <div className="min-h-screen flex items-center justify-center bg-gray-100">

            <div className="bg-white p-8 rounded shadow-md w-96">

                <h2 className="text-2xl font-bold mb-6 text-center">
                    Login
                </h2>

                <input
                    className="border w-full px-3 py-2 mb-4 rounded"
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
                    onClick={handleLogin}
                    className="bg-blue-500 text-white w-full py-2 rounded hover:bg-blue-600"
                >
                    Login
                </button>

                <p
                    className="text-center mt-4 text-blue-500 cursor-pointer"
                    onClick={() => navigate("/signup")}
                >
                    Don't have account? Signup
                </p>

            </div>

        </div>

    );

}

export default Login;
