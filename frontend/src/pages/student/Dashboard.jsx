import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import api from '../../services/api';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function StudentDashboard() {
  const { user } = useAuth();
  const [aspirasis, setAspirasis] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/aspirasi/me').then(res => {
      setAspirasis(res.data);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  const counts = {
    menunggu: aspirasis.filter(a => a.status === 'Menunggu').length,
    proses: aspirasis.filter(a => a.status === 'Proses').length,
    selesai: aspirasis.filter(a => a.status === 'Selesai').length,
  };

  const recent = aspirasis.slice(0, 5);

  return (
    <>
      <div className="page-header">
        <h1 className="page-title">Halo, {user?.nama}!</h1>
        <Link to="/aspirasi/new" className="btn btn-primary">+ Kirim Aspirasi</Link>
      </div>

      <div className="stats-grid">
        <div className="stat-card stat-menunggu">
          <span className="stat-value">{counts.menunggu}</span>
          <span className="stat-label">Menunggu</span>
        </div>
        <div className="stat-card stat-proses">
          <span className="stat-value">{counts.proses}</span>
          <span className="stat-label">Proses</span>
        </div>
        <div className="stat-card stat-selesai">
          <span className="stat-value">{counts.selesai}</span>
          <span className="stat-label">Selesai</span>
        </div>
      </div>

      <div className="card-static">
        <h3 style={{ marginBottom: '1rem' }}>Aspirasi Terbaru</h3>
        {recent.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📭</div>
            <div className="empty-state-text">Belum ada aspirasi. Kirim aspirasi pertama Anda!</div>
            <Link to="/aspirasi/new" className="btn btn-primary">Kirim Aspirasi</Link>
          </div>
        ) : (
          <div className="table-wrapper" style={{ border: 'none', boxShadow: 'none' }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Kategori</th>
                  <th>Lokasi</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {recent.map(a => (
                  <tr key={a.id}>
                    <td>{new Date(a.created_at).toLocaleDateString('id-ID')}</td>
                    <td>{a.kategori?.ket_kategori}</td>
                    <td>{a.lokasi}</td>
                    <td><StatusBadge status={a.status} /></td>
                    <td><Link to={`/aspirasi/${a.id}`} className="btn btn-sm btn-outline">Lihat</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
