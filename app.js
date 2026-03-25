// Accessed on 21/03/2026 14:36
const express = require("express");
const fs = require("fs");
const app = express();
const port = 3000;

let tasks = [];
try {
  const data = fs.readFileSync("task.json", "utf8");
  const parsed = JSON.parse(data);
  tasks = parsed.tasks || [];
} catch (err) {
  console.log("Error reading task.json:", err);
}

function saveTasks() {
  try {
    fs.writeFileSync("task.json", JSON.stringify({ tasks }, null, 2));
  } catch (err) {
    console.log("Error writing task.json:", err);
  }
}
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/tasks", (req, res) => {
  if (req.params.completed == "true" || req.params.completed == "false") {
    const completed = req.params.completed === "true";
    console.log("Completed:", completed);
    const filteredTasks = tasks.filter((t) => t.completed === completed);
    return res.json({ result: filteredTasks });
  }

  res.json({ result: tasks });
});

app.get("/tasks/priority/:level", (req, res) => {
  const priority = req.params.level;
  const filteredTasks = tasks.filter((t) => t.priority === priority);
  res.json({ result: filteredTasks });
});

app.get("/tasks/:id", (req, res) => {
  let taskData = tasks.find((t) => {
    return t.id == req.params.id;
  });

  if (taskData === undefined) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.json({ result: taskData });
});

app.post("/tasks", (req, res) => {
  const maxId = tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) : 0;
  req.body.id = maxId + 1;

  if (
    req.body.title === undefined ||
    req.body.description === undefined ||
    req.body.title === "" ||
    req.body.description === "" ||
    req.body.title === null ||
    req.body.description === null
  ) {
    return res.status(400).json({ message: "Invalid task data" });
  }

  req.body.completed = false;
  req.body.createdAt = new Date().toISOString();
  tasks.push(req.body);
  tasks.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  saveTasks();
  res.json({
    message: "Task added successfully",
    result: tasks,
  });
});

app.put("/tasks/:id", (req, res) => {
  const taskId = parseInt(req.params.id);
  const taskIndex = tasks.findIndex((t) => t.id === taskId);

  if (taskIndex === -1) {
    return res.status(404).json({ message: "Task not found" });
  }

  tasks[taskIndex] = { ...tasks[taskIndex], ...req.body };
  saveTasks();
  res.json({ message: "Task updated successfully", result: tasks[taskIndex] });
});

app.delete("/tasks/:id", (req, res) => {
  const taskId = parseInt(req.params.id);
  const taskIndex = tasks.findIndex((t) => t.id === taskId);

  if (taskIndex === -1) {
    return res.status(404).json({ message: "Task not found" });
  }

  tasks.splice(taskIndex, 1);
  saveTasks();
  res.json({ message: "Task deleted successfully" });
});

app.listen(port, (err) => {
  if (err) {
    return console.log("Something bad happened", err);
  }
  console.log(`Server is listening on ${port}`);
});

module.exports = app;
