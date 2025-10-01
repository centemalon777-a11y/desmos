import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import ProgressBar from './pages/ProgressBar';
import Lectures from './pages/Lectures';
import Quizzes from './pages/Quizzes';
import History from './pages/History';
import Scores from './pages/Scores';
import Exam from './pages/Exam';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/progress" element={<ProgressBar />} />
        <Route path="/lectures" element={<Lectures />} />
        <Route path="/quizzes" element={<Quizzes />} />
        <Route path="/history" element={<History />} />
        <Route path="/scores" element={<Scores />} />
        <Route path="/exam" element={<Exam />} />
      </Routes>
    </Router>
  );
}

export default App;
