import React from "react";
import { Box, Typography, Fab, Container } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { LoadingIndicator } from "./LoadingIndicator";
import TaskTable from "./TaskTable";
import TaskModal from "./TaskModal";
import { useTask } from "../hooks/useTask";
import { useTaskManager } from "../hooks/useTaskManager";
import { updateTask, deleteTask } from "../services";

export const TaskManager = () => {
  const { tasks, loading, refreshTasks } = useTask();
  const {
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
  } = useTaskManager(refreshTasks);

  const handleMarkAsDone = async (taskId) => {
    try {
      await updateTask(taskId, { status: "DONE" });
      await refreshTasks();
    } catch (err) {
      console.error("Error updating task:", err);
    }
  };

  const handleDownloadFile = async (fileUrl, fileName) => {
  try {
    const fullUrl = fileUrl.startsWith("http")
      ? fileUrl
      : `http://localhost:8082${fileUrl.startsWith("/") ? "" : "/"}${fileUrl}`;

    const response = await fetch(fullUrl);
    if (!response.ok) {
      throw new Error(`Download failed with status ${response.status}`);
    }

    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName || `task-file-${Date.now()}.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  } catch (err) {
    console.error("Error downloading file:", err);
  }
};

  const handleDelete = async (taskId) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      try {
        await deleteTask(taskId);
        await refreshTasks();
      } catch (err) {
        console.error("Error deleting task:", err);
      }
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 3 }}>
      {loading ? (
        <LoadingIndicator />
      ) : tasks.length ? (
        <TaskTable
          tasks={tasks}
          onMarkAsDone={handleMarkAsDone}
          onDownloadFile={handleDownloadFile}
          onEdit={handleEditClick}
          onDelete={handleDelete}
        />
      ) : (
        <Box
        sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "70vh",
        }}
        >
        <Typography variant="h4" component="h1" gutterBottom>
            No tasks found!
        </Typography>
        </Box>
      )}

      <TaskModal
        open={open}
        handleClose={handleClose}
        taskData={taskData}
        handleChange={handleChange}
        handleSave={handleSave}
        handleFileChange={handleFileChange}
        file={file}
        isEditing={isEditing}
      />

      <Fab
        aria-label="add"
        color="primary"
        onClick={handleAddClick}
        style={{
          position: "fixed",
          bottom: 16,
          right: 16,
        }}
      >
        <AddIcon />
      </Fab>
    </Container>
  );
};

export default TaskManager;