import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { StudentProvider, useStudent } from './context/StudentContext';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Courses from './pages/Courses';
import Assignments from './pages/Assignments';
import Planner from './pages/Planner';
import Resources from './pages/Resources';
import NotFound from './pages/NotFound';

function PortalLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { compactMode } = useStudent();

  return (
    <div className={`app-shell ${compactMode ? 'app-shell--compact' : ''}`}>
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="app-content">
        <Navbar onMenuClick={() => setSidebarOpen(true)} />
        <main className="main-area">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/assignments" element={<Assignments />} />
            <Route path="/planner" element={<Planner />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <StudentProvider>
      <BrowserRouter>
        <PortalLayout />
      </BrowserRouter>
    </StudentProvider>
  );
}
