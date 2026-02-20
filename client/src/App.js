import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import MySubjects from './pages/MySubjects';
import Assignments from './pages/Assignments';
import Schedule from './pages/Schedule';
import Login from './pages/Login';
import Register from './pages/Register';
import { ScheduleProvider } from './context/ScheduleContext';

function App() {
  return (
    <ScheduleProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected Routes (Layout wrapper) */}
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="subjects" element={<MySubjects />} />
            <Route path="assignments" element={<Assignments />} />
            <Route path="schedule" element={<Schedule />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </Router>
    </ScheduleProvider>
  );
}

export default App;
