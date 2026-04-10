import { Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import AuthLayout from './components/layouts/AuthLayout';
import StudentLayout from './components/layouts/StudentLayout';
import AdminLayout from './components/layouts/AdminLayout';

// Auth pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// Student pages
import StudentDashboard from './pages/student/Dashboard';
import AspirasiForm from './pages/student/AspirasiForm';
import AspirasiList from './pages/student/AspirasiList';
import AspirasiDetail from './pages/student/AspirasiDetail';

// Admin pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminAspirasiList from './pages/admin/AspirasiList';
import AdminAspirasiDetail from './pages/admin/AspirasiDetail';
import KategoriManage from './pages/admin/KategoriManage';

export default function App() {
  return (
    <Routes>
      {/* Auth routes — redirect if already logged in */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* Student routes */}
      <Route element={<StudentLayout />}>
        <Route path="/dashboard" element={<StudentDashboard />} />
        <Route path="/aspirasi/new" element={<AspirasiForm />} />
        <Route path="/aspirasi" element={<AspirasiList />} />
        <Route path="/aspirasi/:id" element={<AspirasiDetail />} />
      </Route>

      {/* Admin routes */}
      <Route element={<AdminLayout />}>
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/aspirasi" element={<AdminAspirasiList />} />
        <Route path="/admin/aspirasi/:id" element={<AdminAspirasiDetail />} />
        <Route path="/admin/kategori" element={<KategoriManage />} />
      </Route>

      {/* Catch-all: redirect to login */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
