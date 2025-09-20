// In your App.js file
import React from "react";
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/UdaanHome";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AthleteForm from "./pages/AthleteForm";
import AthleteProfile from "./pages/AthleteProfile";
import CoachForm from "./pages/CoachForm";
import CoachProfile from "./pages/CoachProfile";
import DietForm from "./pages/DietForm";
import Resources from "./pages/Resources";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/athlete-form" element={<AthleteForm />} />
      <Route path="/athlete-profile" element={<AthleteProfile />} />
      <Route path="/dashboard" element={<AthleteProfile />} />
      <Route path="/coach-form" element={<CoachForm />} />
      <Route path="/coach-dashboard" element={<CoachProfile />} />
      <Route path="/mentor-dashboard" element={<CoachProfile />} />
      <Route path="/sponsor-dashboard" element={<CoachProfile />} />
      <Route path="/diet-recommendation" element={<DietForm />} />
      <Route path="/resources" element={<Resources />} />
    </Routes>
  );
}

export default App;