// src/App.js
import React from "react";
import XRayInspection from "./components/XRayInspection";

import "./app.css";

const App = ({ toggleTheme, mode }) => {
  return <XRayInspection toggleTheme={toggleTheme} mode={mode} />;
};

export default App;
