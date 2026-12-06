import * as React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Tooltip,
  Chip,
  Paper,
} from "@mui/material";
import { Edit, Download, Delete, CheckCircle } from "@mui/icons-material";
import { formatDate, getStatus } from "../utils";

const TaskTable = ({
  tasks,
  onMarkAsDone,
  onDownloadFile,
  onEdit,
  onDelete,
}) => {
  return (
    <TableContainer component={Paper} sx={{ marginTop: "22px" }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell sx={{ fontWeight: "bold" }}>Title</TableCell>
            <TableCell sx={{ fontWeight: "bold" }}>Description</TableCell>
            <TableCell sx={{ fontWeight: "bold" }}>Deadline</TableCell>
            <TableCell sx={{ fontWeight: "bold" }}>Status</TableCell>
            <TableCell sx={{ fontWeight: "bold" }}>Action</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {tasks.map((task) => (
            <TableRow key={task._id}>
              <TableCell sx={{ maxWidth: 200, overflow: "hidden" }}>
                <Tooltip title={task.title}>
                  <span
                    style={{
                      display: "block",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {task.title}
                  </span>
                </Tooltip>
              </TableCell>
              <TableCell sx={{ maxWidth: 250, overflow: "hidden" }}>
                <Tooltip title={task.description}>
                  <span
                    style={{
                      display: "block",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {task.description}
                  </span>
                </Tooltip>
              </TableCell>
              <TableCell>
                {formatDate(task.deadline)}
                <br />
                <code>{getStatus(task.deadline, task.status)}</code>
              </TableCell>
              <TableCell>
                <Chip
                  label={task.status}
                  color={task.status === "DONE" ? "success" : "warning"}
                />
              </TableCell>
              <TableCell>
                {task.status === "TODO" && (
                  <Tooltip title="Mark as Done">
                    <IconButton
                      type="button"
                      onClick={() => onMarkAsDone(task._id)}
                    >
                      <CheckCircle color="success" />
                    </IconButton>
                  </Tooltip>
                )}
                {task.fileUrl && (
                  <Tooltip title="Download PDF">
                    <IconButton
                      type="button"
                      onClick={() =>
                        onDownloadFile(task.fileUrl, task.fileName)
                      }
                    >
                      <Download color="primary" />
                    </IconButton>
                  </Tooltip>
                )}
                <Tooltip title="Edit Task">
                  <IconButton type="button" onClick={() => onEdit(task)}>
                    <Edit color="secondary" />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Delete Task">
                  <IconButton
                    type="button"
                    onClick={() => onDelete(task._id)}
                  >
                    <Delete color="error" />
                  </IconButton>
                </Tooltip>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default TaskTable;