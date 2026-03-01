const express = require("express");
const router = express.Router();
const todo = require("../model/todo");

router.get("/", async (req, res) => {
  try {
    const todos = await todo.find();
    res.json(todos);
  } catch (error) {
    res.status(500).json({ message: "Error fetching todos" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { title } = req.body;
    const newtodo = await todo.create({ title });
    res.status(201).json(newtodo);
  } catch (error) {
    res.status(500).json({ message: "Error creating todo" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const updatedTodo = await todo.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    res.json(updatedTodo);
  } catch (error) {
    res.status(500).json({ message: "Error updating todo" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await todo.findByIdAndDelete(req.params.id);
    res.json({ message: "Todo deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting todo" });
  }
});


module.exports = router; 
