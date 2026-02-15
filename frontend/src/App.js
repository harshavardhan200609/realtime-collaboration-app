import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Board from "./pages/Board";

import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {

    return (

        <BrowserRouter>

            <Routes>

                <Route path="/" element={<Login />} />

                <Route path="/signup" element={<Signup />} />

                <Route path="/dashboard" element={<Dashboard />} />

                <Route path="/board/:id" element={<Board />} />

            </Routes>

        </BrowserRouter>

    );

}

export default App;
