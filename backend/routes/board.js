const express = require("express");
const router = express.Router();

const Board = require("../models/Board");


// CREATE BOARD API
router.post("/create", async (req, res) => {
    try {

        const { title, ownerId } = req.body;

        const newBoard = new Board({
            title,
            owner: ownerId,
            members: [ownerId]
        });

        await newBoard.save();

        res.status(201).json({
            message: "Board created successfully",
            board: newBoard
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server error"
        });
    }
});


// GET ALL BOARDS
router.get("/all/:userId", async (req, res) => {
    try {

        const boards = await Board.find({
            members: req.params.userId
        });

        res.status(200).json(boards);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server error"
        });
    }
});


module.exports = router;
