import socket from "../socket";
import { useEffect, useState } from "react";
import API from "../api/api";
import { useParams } from "react-router-dom";

import {
    DragDropContext,
    Droppable,
    Draggable
} from "@hello-pangea/dnd";

function Board() {

    const { id } = useParams();
    

    const [lists, setLists] = useState([]);
    const [listTitle, setListTitle] = useState("");

    const [tasks, setTasks] = useState({});
    const [taskTitle, setTaskTitle] = useState({});
    const [users, setUsers] = useState([]);

    const userId = localStorage.getItem("userId");

    // Fetch lists
    const fetchLists = async () => {

        try {

            const res = await API.get(`/lists/${id}`);

            setLists(res.data);

            res.data.forEach(list => fetchTasks(list._id));

        } catch (error) {

            console.error(error);

        }

    };
const fetchUsers = async () => {

    try {

        const res = await API.get("/auth/users");

        setUsers(res.data);

    } catch (error) {

        console.error(error);

    }

};


    useEffect(() => {

    fetchLists();
    fetchUsers();

    socket.on("taskCreated", fetchLists);
    socket.on("taskMoved", fetchLists);
    socket.on("taskDeleted", fetchLists);
    socket.on("taskUpdated", fetchLists);

    return () => {

        socket.off("taskCreated");
        socket.off("taskMoved");
        socket.off("taskDeleted");
        socket.off("taskUpdated");

    };
}, [id]);

    // Fetch tasks
    const fetchTasks = async (listId) => {

        try {

            const res = await API.get(`/tasks/${listId}`);

            setTasks(prev => ({
                ...prev,
                [listId]: res.data
            }));

        } catch (error) {

            console.error(error);

        }

    };

    // Create list
    const createList = async () => {

        if (!listTitle.trim()) return;

        try {

            await API.post("/lists/create", {
                title: listTitle,
                boardId: id
            });

            setListTitle("");

            fetchLists();

        } catch (error) {

            console.error(error);

        }

    };

    // Create task
    const createTask = async (listId) => {

        const title = taskTitle[listId];

        if (!title || !title.trim()) return;

        try {

            await API.post("/tasks/create", {
                title,
                description: "",
                listId,
                assignedTo: taskTitle[`user_${listId}`] || userId
            });

            setTaskTitle(prev => ({
                ...prev,
                [listId]: ""
            }));

            fetchLists();

        } catch (error) {

            console.error(error);

        }

    };

    // Drag handler
    const onDragEnd = async (result) => {

        if (!result.destination) return;

        const taskId = result.draggableId;
        const newListId = result.destination.droppableId;

        try {

            await API.put(`/tasks/move/${taskId}`, {
                listId: newListId
            });

            fetchLists();

        } catch (error) {

            console.error(error);

        }

    };
const deleteTask = async (taskId) => {

    try {

        await API.delete(`/tasks/${taskId}`);

        fetchLists();

    } catch (error) {

        console.error("Delete error:", error);

    }

};

const updateTask = async (taskId) => {

    const newTitle = prompt("Enter new task title:");

    if (!newTitle) return;

    try {

        await API.put(`/tasks/update/${taskId}`, {
            title: newTitle
        });

        fetchLists();

    } catch (error) {

        console.error(error);

    }

};



    return (

        <div className="min-h-screen bg-gray-100 p-6">

            <h1 className="text-3xl font-bold mb-6">
                Realtime Collaboration Board
            </h1>

            {/* Create List */}
            <div className="mb-6">

                <input
                    className="border px-3 py-2 rounded mr-2"
                    placeholder="Enter list title"
                    value={listTitle}
                    onChange={(e) => setListTitle(e.target.value)}
                />

                <button
                    onClick={createList}
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                >
                    Create List
                </button>

            </div>

            <DragDropContext onDragEnd={onDragEnd}>

                <div className="flex gap-6 overflow-x-auto">

                    {lists.map(list => (

                        <Droppable
                            droppableId={String(list._id)}
                            key={list._id}
                        >

                            {(provided) => (

                                <div
                                    ref={provided.innerRef}
                                    {...provided.droppableProps}
                                    className="bg-white p-4 rounded shadow w-72 flex-shrink-0"
                                >

                                    <h2 className="font-semibold text-lg mb-3">
                                        {list.title}
                                    </h2>

                                    {/* Add task */}
<input
    className="border px-2 py-1 w-full mb-2 rounded"
    placeholder="Enter task title"
    value={taskTitle[list._id] || ""}
    onChange={(e) =>
        setTaskTitle({
            ...taskTitle,
            [list._id]: e.target.value
        })
    }
/>

<select
    className="border px-2 py-1 w-full mb-2 rounded"
    onChange={(e) =>
        setTaskTitle({
            ...taskTitle,
            [`user_${list._id}`]: e.target.value
        })
    }
>
    <option value="">Assign User</option>

    {users.map(user => (
        <option key={user._id} value={user._id}>
            {user.name}
        </option>
    ))}

</select>

<button
    onClick={() => createTask(list._id)}
    className="bg-green-500 text-white w-full py-1 rounded hover:bg-green-600"
>
    Add Task
</button>

                                    {/* Task list */}
                                    <div className="mt-3">

                                       {(tasks[list._id] || []).map((task, index) => (

    <Draggable
        key={task._id}
        draggableId={String(task._id)}
        index={index}
    >

        {(provided) => (

            <div
                ref={provided.innerRef}
                {...provided.draggableProps}
                {...provided.dragHandleProps}
                className="bg-gray-100 p-3 rounded shadow mb-2 cursor-grab hover:bg-gray-200"
            >

                <div className="flex justify-between items-center w-full">

                    <span>{task.title}</span>

                    <div>

                        <button
                            onClick={() => updateTask(task._id)}
                            className="text-blue-500 mr-2"
                        >
                            ✎
                        </button>

                        <button
                            onClick={() => deleteTask(task._id)}
                            className="text-red-500"
                        >
                            ✕
                        </button>

                    </div>

                </div>

            </div>

        )}

    </Draggable>

))}
                                        {provided.placeholder}

                                    </div>

                                </div>

                            )}

                        </Droppable>

                    ))}

                </div>

            </DragDropContext>

        </div>

    );

}

export default Board;
