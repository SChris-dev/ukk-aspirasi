import { useState } from 'react';
import { Outlet, NavLink, Navigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import LoadingSpinner from '../common/LoadingSpinner';
import ChatBubble from '../chatbot/ChatBubble';
import ChatPanel from '../chatbot/ChatPanel';

export default function StudentLayout() {
  const { user, isSiswa, loading, logout, isAuthenticated } = useAuth();
  const [chatOpen, setChatOpen] = useState(false);

  if (loading) return <LoadingSpinner fullPage />;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (!isSiswa) return <Navigate to="/admin/dashboard" replace />;

  return (
    <div className="student-layout">
      <nav className="navbar">
        <NavLink to="/dashboard" className="navbar-brand">
          📢 Pengaduan Sarana
        </NavLink>
        <ul className="navbar-links">
          <li><NavLink to="/dashboard">Dashboard</NavLink></li>
          <li><NavLink to="/aspirasi/new">Kirim Aspirasi</NavLink></li>
          <li><NavLink to="/aspirasi" end>Aspirasi Saya</NavLink></li>
        </ul>
        <div className="navbar-user">
          <span className="navbar-user-name">{user?.nama}</span>
          <button className="btn-logout" onClick={logout}>Keluar</button>
        </div>
      </nav>
      <main className="student-content">
        <Outlet />
      </main>

      {/* Chatbot */}
      {chatOpen && <ChatPanel onClose={() => setChatOpen(false)} />}
      <ChatBubble isOpen={chatOpen} onClick={() => setChatOpen(prev => !prev)} />
    </div>
  );
}
