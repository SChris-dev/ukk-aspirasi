import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function AdminDashboard() {
  const [aspirasis, setAspirasis] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/aspirasi').then(res => {
      setAspirasis(res.data);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  const counts = {
    total: aspirasis.length,
    menunggu: aspirasis.filter(a => a.status === 'Menunggu').length,
    proses: aspirasis.filter(a => a.status === 'Proses').length,
    selesai: aspirasis.filter(a => a.status === 'Selesai').length,
  };

  const recent = aspirasis.slice(0, 5);

  return (
    <>
      <div className="page-header">
        <h1 className="page-title">Dashboard Admin</h1>
      </div>

      <div className="stats-grid">
        <div className="stat-card stat-total">
          <span className="stat-value">{counts.total}</span>
          <span className="stat-label">Total Aspirasi</span>
        </div>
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
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3>Aspirasi Terbaru</h3>
          <Link to="/admin/aspirasi" className="btn btn-sm btn-outline">Lihat Semua</Link>
        </div>
        {recent.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-text">Belum ada aspirasi masuk.</div>
          </div>
        ) : (
          <div className="table-wrapper" style={{ border: 'none', boxShadow: 'none' }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Siswa</th>
                  <th>Kategori</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {recent.map(a => (
                  <tr key={a.id}>
                    <td>{new Date(a.created_at).toLocaleDateString('id-ID')}</td>
                    <td>{a.siswa?.nama} ({a.nis})</td>
                    <td>{a.kategori?.ket_kategori}</td>
                    <td><StatusBadge status={a.status} /></td>
                    <td><Link to={`/admin/aspirasi/${a.id}`} className="btn btn-sm btn-outline">Detail</Link></td>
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
