const express = require("express");
const router = express.Router();

const List = require("../models/List");


// CREATE LIST API
router.post("/create", async (req, res) => {
    try {

        const { title, boardId } = req.body;

        const newList = new List({
            title,
            boardId
        });

        await newList.save();

        res.status(201).json({
            message: "List created successfully",
            list: newList
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server error"
        });
    }
});


// GET LISTS BY BOARD
router.get("/:boardId", async (req, res) => {
    try {

        const lists = await List.find({
            boardId: req.params.boardId
        });

        res.status(200).json(lists);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server error"
        });
    }
});


module.exports = router;
