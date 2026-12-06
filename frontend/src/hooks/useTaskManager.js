import { useState } from "react";
import { createTask, updateTask } from "../services";

export const useTaskManager = (refreshTasks) => {
  const [open, setOpen] = useState(false);
  const [taskData, setTaskData] = useState(null);
  const [file, setFile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const handleAddClick = () => {
    setIsEditing(false);
    setTaskData({ title: "", description: "", deadline: "", status: "TODO" });
    setFile(null);
    setOpen(true);
  };

  const handleEditClick = (task) => {
    setIsEditing(true);
    setTaskData(task);
    setFile(null);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setTaskData(null);
    setFile(null);
  };

  const handleChange = (field, value) => {
    setTaskData((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileChange = (event) => {
    console.log("handleFileChange invoked, event:", event);
    if (event?.target?.files?.length) {
      setFile(event.target.files[0]);
    } else {
      setFile(null);
    }
  };

  const handleSave = async () => {
    if (!taskData) return;

    try {
      if (isEditing) {
        await updateTask(taskData._id, {
          title: taskData.title,
          description: taskData.description,
          deadline: taskData.deadline,
        });
      } else {
        const formData = new FormData();
        formData.append("title", taskData.title || "");
        formData.append("description", taskData.description || "");
        formData.append("deadline", taskData.deadline || "");
        formData.append("status", taskData.status || "TODO");
        if (file) {
          formData.append("pdf", file);
        }
        console.log("formData in handleSave", formData);
        await createTask(formData);
      }

      await refreshTasks();
      handleClose();
    } catch (err) {
      console.error("Error saving task:", err);
    }
  };

  return {
    open,
    taskData,
    file,
    isEditing,
    handleAddClick,
    handleEditClick,
    handleClose,
    handleChange,
    handleFileChange,
    handleSave,
  };
};