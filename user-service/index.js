const express = require("express");
const cors = require("cors");

const app = express();
app.use(express.json());

// ✅ Enable CORS for all routes
app.use(cors());

let users = []; // in-memory database

app.get("/users/:id", (req, res) => {
  const user = users.find(u => u.id == req.params.id);
  user ? res.json(user) : res.status(404).json({ message: "User not found" });
});

app.post("/users", (req, res) => {
  const user = { id: users.length + 1, name: req.body.name };
  users.push(user);
  res.status(201).json(user);
});

app.listen(5001, () => console.log("✅ User Service running on port 5001"));
