import { useEffect, useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

function Dashboard() {

    const [boards, setBoards] = useState([]);
    const [title, setTitle] = useState("");

    const navigate = useNavigate();

    const userId = localStorage.getItem("userId");

    const fetchBoards = async () => {

        try {

            const res = await API.get(`/boards/all/${userId}`);
            setBoards(res.data);

        } catch (error) {

            console.error(error);

        }

    };

    useEffect(() => {

        fetchBoards();

    }, []);

    const createBoard = async () => {

        if (!title.trim()) return;

        try {

            await API.post("/boards/create", {
                title,
                ownerId: userId
            });

            setTitle("");

            fetchBoards();

        } catch (error) {

            console.error(error);

        }

    };

    return (

        <div className="min-h-screen bg-gray-100 p-6">

            <h1 className="text-3xl font-bold mb-6">
                Dashboard
            </h1>

            <div className="mb-6">

                <input
                    className="border px-3 py-2 rounded mr-2"
                    placeholder="Enter board title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <button
                    onClick={createBoard}
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                >
                    Create Board
                </button>

            </div>

            <div className="grid grid-cols-3 gap-4">

                {boards.map(board => (

                    <div
                        key={board._id}
                        onClick={() => navigate(`/board/${board._id}`)}
                        className="bg-white p-4 rounded shadow cursor-pointer hover:bg-gray-100"
                    >

                        <h3 className="font-semibold">
                            {board.title}
                        </h3>

                    </div>

                ))}

            </div>

        </div>

    );

}

export default Dashboard;
