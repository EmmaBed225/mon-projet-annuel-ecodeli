// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Accueil from "./pages/Accueil";
import LoginPage from "./pages/LoginPage";
import FormulaireInsc from "./pages/FormulaireInsc";
import SuiviColis from "./pages/Suivicolis";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<FormulaireInsc />} />
         <Route path="/suivicolis" element={<SuiviColis />} />
      </Routes>
    </Router>
  );
}
