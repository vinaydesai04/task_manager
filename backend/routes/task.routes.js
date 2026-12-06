const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const router = express.Router();
const taskController = require("../controllers/task.controller");

const uploadDir = path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({ storage });

router.get("/", taskController.getTasks);
router.post("/", upload.single("pdf"), taskController.createTask);
router.patch("/:id", upload.single("pdf"), taskController.updateTask);
router.delete("/:id", taskController.deleteTask);

module.exports = router;