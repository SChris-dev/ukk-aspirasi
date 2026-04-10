import { Outlet, NavLink, Navigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import LoadingSpinner from '../common/LoadingSpinner';

export default function AdminLayout() {
  const { user, isAdmin, loading, logout, isAuthenticated } = useAuth();

  if (loading) return <LoadingSpinner fullPage />;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (!isAdmin) return <Navigate to="/dashboard" replace />;

  return (
    <div className="admin-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="sidebar-brand-text">Admin Panel</div>
          <div className="sidebar-brand-sub">Pengaduan Sarana</div>
        </div>
        <ul className="sidebar-nav">
          <li><NavLink to="/admin/dashboard">📊 Dashboard</NavLink></li>
          <li><NavLink to="/admin/aspirasi">📋 Aspirasi</NavLink></li>
          <li><NavLink to="/admin/kategori">🏷️ Kategori</NavLink></li>
        </ul>
        <div className="sidebar-footer">
          <div className="sidebar-user">Admin: {user?.username}</div>
          <button className="btn-logout btn-block" onClick={logout}>Keluar</button>
        </div>
      </aside>
      <main className="admin-content">
        <Outlet />
      </main>
    </div>
  );
}
