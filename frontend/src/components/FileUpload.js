import React from "react";
import { Box, Button, IconButton } from "@mui/material";
import UploadIcon from "@mui/icons-material/Upload";
import { Delete } from "@mui/icons-material";

export default function FileUpload({ file, onFileChange }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", mt: 2 }}>
      <input
        accept="application/pdf"
        style={{ display: "none" }}
        id="upload-file"
        type="file"
        onChange={onFileChange}
      />
      <label htmlFor="upload-file">
        <Button
          variant="contained"
          component="span"
          startIcon={<UploadIcon />}
        >
          {file ? file.name : "Upload PDF"}
        </Button>
      </label>
      {file && (
        <IconButton
          sx={{ ml: 1 }}
          onClick={() => onFileChange({ target: { files: [] } })}
        >
          <Delete color="error" />
        </IconButton>
      )}
    </Box>
  );
}