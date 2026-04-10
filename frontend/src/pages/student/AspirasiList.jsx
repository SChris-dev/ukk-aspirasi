import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function AspirasiList() {
  const [aspirasis, setAspirasis] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ status: '', kategori_id: '' });

  useEffect(() => {
    api.get('/kategori').then(res => setCategories(res.data)).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (filters.status) params.status = filters.status;
    if (filters.kategori_id) params.kategori_id = filters.kategori_id;
    api.get('/aspirasi/me', { params })
      .then(res => setAspirasis(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [filters]);

  return (
    <>
      <div className="page-header">
        <h1 className="page-title">Aspirasi Saya</h1>
        <Link to="/aspirasi/new" className="btn btn-primary">+ Kirim Aspirasi</Link>
      </div>

      <div className="filter-bar">
        <div className="filter-group">
          <span className="filter-label">Status</span>
          <select
            className="form-select"
            value={filters.status}
            onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
          >
            <option value="">Semua</option>
            <option value="Menunggu">Menunggu</option>
            <option value="Proses">Proses</option>
            <option value="Selesai">Selesai</option>
          </select>
        </div>
        <div className="filter-group">
          <span className="filter-label">Kategori</span>
          <select
            className="form-select"
            value={filters.kategori_id}
            onChange={(e) => setFilters(prev => ({ ...prev, kategori_id: e.target.value }))}
          >
            <option value="">Semua</option>
            {categories.map(c => (
              <option key={c.id} value={c.id}>{c.ket_kategori}</option>
            ))}
          </select>
        </div>
      </div>

      {loading ? <LoadingSpinner /> : aspirasis.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📭</div>
          <div className="empty-state-text">Belum ada aspirasi. Kirim aspirasi pertama Anda!</div>
          <Link to="/aspirasi/new" className="btn btn-primary">Kirim Aspirasi</Link>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>No</th>
                <th>Tanggal</th>
                <th>Kategori</th>
                <th>Lokasi</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {aspirasis.map((a, i) => (
                <tr key={a.id}>
                  <td>{i + 1}</td>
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
    </>
  );
}
