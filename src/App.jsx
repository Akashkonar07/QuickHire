import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import UrbanCompanySPA from './urban_company_clone_preview';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Router>
        <Routes>
          <Route path="/" element={<UrbanCompanySPA />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
