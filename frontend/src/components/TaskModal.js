import React from "react";
import { Modal, TextField, Button, Box } from "@mui/material";
import { formatDateForInput } from "../utils";
import FileUpload from "./FileUpload";

const TaskModal = ({
  open,
  handleClose,
  taskData,
  handleChange,
  handleSave,
  handleFileChange,
  file,
  isEditing,
}) => {
  const onFormSubmit = (e) => {
    e.preventDefault();
    handleSave();
  };

  return (
    <Modal open={open} onClose={handleClose}>
      <Box
        component="form"
        onSubmit={onFormSubmit}
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 400,
          bgcolor: "background.paper",
          boxShadow: 24,
          p: 4,
          borderRadius: 1,
        }}
      >
        <TextField
          label="Title"
          fullWidth
          required
          margin="normal"
          value={taskData?.title || ""}
          onChange={(e) => handleChange("title", e.target.value)}
        />
        <TextField
          label="Description"
          fullWidth
          required
          margin="normal"
          value={taskData?.description || ""}
          onChange={(e) => handleChange("description", e.target.value)}
        />
        <TextField
          label="Deadline"
          type="date"
          fullWidth
          required
          margin="normal"
          slotProps={{
            inputLabel: { shrink: true },
          }}
          value={formatDateForInput(taskData?.deadline || "")}
          onChange={(e) => handleChange("deadline", e.target.value)}
        />

        {!isEditing && <FileUpload file={file} onFileChange={handleFileChange} />}

        <Box sx={{ display: "flex", justifyContent: "space-between", mt: 3 }}>
          <Button type="button" onClick={handleClose}>
            Cancel
          </Button>
          <Button type="submit" variant="contained" color="primary">
            {isEditing ? "Update" : "Save"}
          </Button>
        </Box>
      </Box>
    </Modal>
  );
};

export default TaskModal;