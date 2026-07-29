import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './pages/Dashboard';
import PDFAssistant from './pages/PDFAssistant';
import YouTubeAssistant from './pages/YouTubeAssistant';
import CodeXRay from './pages/CodeXRay';
import ChatTutor from './pages/ChatTutor';
import InterviewPrep from './pages/InterviewPrep';
import StudyPlanner from './pages/StudyPlanner';

function MainApp() {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });
  const [currentTab, setCurrentTab] = useState('dashboard');

  const handleLoginSuccess = (userData: any, token: string) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
    navigate('/dashboard');
  };

  const renderTabContent = () => {
    switch (currentTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'pdf':
        return <PDFAssistant />;
      case 'youtube':
        return <YouTubeAssistant />;
      case 'code':
        return <CodeXRay />;
      case 'chat':
        return <ChatTutor />;
      case 'interview':
        return <InterviewPrep />;
      case 'planner':
        return <StudyPlanner />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Routes>
      <Route path="/" element={<Landing onNavigate={(path) => navigate(`/${path}`)} onLoginSuccess={handleLoginSuccess} />} />
      <Route path="/login" element={<Login onNavigate={(path) => navigate(`/${path}`)} onLoginSuccess={handleLoginSuccess} />} />
      <Route path="/signup" element={<Signup onNavigate={(path) => navigate(`/${path}`)} onSignupSuccess={handleLoginSuccess} />} />
      
      <Route 
        path="/dashboard" 
        element={
          user ? (
            <DashboardLayout currentTab={currentTab} setCurrentTab={setCurrentTab}>
              {renderTabContent()}
            </DashboardLayout>
          ) : (
            <Navigate to="/login" />
          )
        } 
      />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <MainApp />
    </BrowserRouter>
  );
}
