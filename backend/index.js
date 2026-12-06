const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 8082;
const DB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/task-manager";
const taskRoutes = require("./routes/task.routes");

app.use(cors());
app.use(express.json());
app.use("/api/tasks", taskRoutes);
app.use("/uploads", express.static("uploads"));

mongoose
  .connect(DB_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`Server is listening on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to MongoDB:", err);
  });