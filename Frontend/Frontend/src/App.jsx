import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import JobPage from './pages/jobPage';
import AdminPage from './admin/AdminPage'; // Import your AdminPage component

// This helper component decides whether to show the navbar
const NavigationWrapper = () => {
  const location = useLocation();
  
  // If the URL is exactly '/admin', do not show the top navbar
  if (location.pathname === '/admin') {
    return null;
  }
  
  return <Navbar />;
};

const App = () => {
  return (
    <BrowserRouter>
      {/* Logic to hide navbar on admin page */}
      <NavigationWrapper />

      <Routes>
        <Route path="/" element={<JobPage />} />
        <Route path="/jobs" element={<JobPage />} />
        
        {/* Admin Route */}
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;