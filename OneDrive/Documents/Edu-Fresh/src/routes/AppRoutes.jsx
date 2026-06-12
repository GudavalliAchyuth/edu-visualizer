import { Routes, Route } from "react-router-dom";
import Visualizer from "../pages/Visualizer";
// Update this line to target the specific file
import AIMentor from "../pages/AIMentor/AIMentor"; 
import Landing from "../pages/Landing";
import Dashboard from "../pages/Dashboard";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/visualizer" element={<Visualizer />} />
      <Route path="/mentor" element={<AIMentor />} />
    </Routes>
  );
}

export default AppRoutes;