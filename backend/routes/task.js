const express = require("express");
const router = express.Router();

const Task = require("../models/Task");


// CREATE TASK API
router.post("/create", async (req, res) => {
    try {

        const { title, description, listId, assignedTo } = req.body;

        const newTask = new Task({
            title,
            description,
            listId,
            assignedTo
        });

        await newTask.save();
        req.app.get("io").emit("taskCreated", newTask);


        res.status(201).json({
            message: "Task created successfully",
            task: newTask
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server error"
        });
    }
});


// GET TASKS BY LIST
router.get("/:listId", async (req, res) => {
    try {

        const tasks = await Task.find({
            listId: req.params.listId
        });

        res.status(200).json(tasks);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server error"
        });
    }
});


// MOVE TASK (Drag and Drop Support)
router.put("/move/:taskId", async (req, res) => {
    try {

        const { listId } = req.body;

        const updatedTask = await Task.findByIdAndUpdate(
            req.params.taskId,
            { listId },
            { new: true }
        );
        req.app.get("io").emit("taskMoved", updatedTask);


        res.status(200).json({
            message: "Task moved successfully",
            task: updatedTask
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server error"
        });
    }
});
// DELETE TASK
router.delete("/:taskId", async (req, res) => {

    try {

        await Task.findByIdAndDelete(req.params.taskId);
        req.app.get("io").emit("taskDeleted", req.params.taskId);


        res.json({
            message: "Task deleted successfully"
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Server error"
        });

    }

});

// UPDATE TASK TITLE
router.put("/update/:taskId", async (req, res) => {

    try {

        const { title } = req.body;

        const updatedTask = await Task.findByIdAndUpdate(
            req.params.taskId,
            { title },
            { new: true }
        );

        // realtime emit
        req.app.get("io").emit("taskUpdated", updatedTask);

        res.json({
            message: "Task updated successfully",
            task: updatedTask
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Server error"
        });

    }

});



module.exports = router;
