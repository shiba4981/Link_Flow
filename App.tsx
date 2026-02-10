
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import PublicProfile from './pages/PublicProfile';
import Login from './pages/Login';
import Home from './pages/Home';
import { UserProfile, ThemeType } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('linkflow_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(!!user);

  useEffect(() => {
    if (user) {
      localStorage.setItem('linkflow_user', JSON.stringify(user));
    }
  }, [user]);

  const handleLogin = (username: string) => {
    const mockUser: UserProfile = {
      id: '1',
      username,
      displayName: username.charAt(0).toUpperCase() + username.slice(1),
      bio: 'Digital Creator & Adventurer',
      profilePic: `https://picsum.photos/seed/${username}/200`,
      links: [
        // Added the missing 'category' property to satisfy UniversalLink type requirements
        { id: '1', category: 'social', platform: 'instagram', title: 'Follow on Instagram', url: 'https://instagram.com', isVisible: true, clicks: 124 },
        { id: '2', category: 'social', platform: 'youtube', title: 'My Channel', url: 'https://youtube.com', isVisible: true, clicks: 543 },
        { id: '3', category: 'professional', platform: 'linkedin', title: 'Professional Profile', url: 'https://linkedin.com', isVisible: true, clicks: 88 },
      ],
      theme: ThemeType.GRADIENT,
      views: 1205,
    };
    setUser(mockUser);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
    localStorage.removeItem('linkflow_user');
  };

  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home isLoggedIn={isLoggedIn} />} />
        <Route 
          path="/login" 
          element={isLoggedIn ? <Navigate to="/dashboard" /> : <Login onLogin={handleLogin} />} 
        />
        <Route 
          path="/dashboard" 
          element={isLoggedIn ? <Dashboard user={user!} setUser={setUser} onLogout={handleLogout} /> : <Navigate to="/login" />} 
        />
        <Route path="/:username" element={<PublicProfile />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
