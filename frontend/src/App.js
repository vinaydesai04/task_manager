import React from "react";
import { CssBaseline } from "@mui/material";
import AppBar from "./components/AppBar";
import TaskManager from "./components/TaskManager";

export default function App() {
  return (
    <>
      <CssBaseline />
      <AppBar />
      <TaskManager />
    </>
  );
}