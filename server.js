import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import todoRoutes from "./routes/todos.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors()); //
app.use(express.json());

app.use("/api/todos", todoRoutes);

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to CRUD API!");
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
