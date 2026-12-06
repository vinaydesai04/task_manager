const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ["TODO", "DONE"],
      default: "TODO",
    },
    deadline: {
      type: Date,
      required: true,
    },
    // Optional fields for the linked PDF file upload feature
    fileUrl: {
      type: String,
      default: null,
    },
    fileName: {
      type: String,
      default: null,
    },
    fileMimeType: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true, // provides createdAt ("Created On") and updatedAt
  }
);

module.exports = mongoose.model("Task", taskSchema);