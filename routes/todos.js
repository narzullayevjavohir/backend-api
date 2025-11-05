import express from "express";
const router = express.Router();

let todos = [];

router.post("/", (req, res) => {
  const { title } = req.body;
  const newTodo = { id: Date.now(), title };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

router.get("/", (req, res) => {
  res.json(todos);
});

router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { title } = req.body;
  todos = todos.map((t) => (t.id == id ? { ...t, title } : t));
  res.json({ message: "Todo updated!" });
});

router.delete("/:id", (req, res) => {
  const { id } = req.params;
  todos = todos.filter((t) => t.id != id);
  res.json({ message: "Todo deleted!" });
});

export default router;
