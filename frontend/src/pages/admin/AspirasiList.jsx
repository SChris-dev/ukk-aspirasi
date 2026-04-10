import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const BULAN = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];

export default function AdminAspirasiList() {
  const [aspirasis, setAspirasis] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: '', kategori_id: '', siswa: '', bulan: '', tahun: '', tanggal: ''
  });

  useEffect(() => {
    api.get('/kategori').then(res => setCategories(res.data)).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = {};
    Object.entries(filters).forEach(([k, v]) => { if (v) params[k] = v; });
    api.get('/admin/aspirasi', { params })
      .then(res => setAspirasis(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [filters]);

  const updateFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters({ status: '', kategori_id: '', siswa: '', bulan: '', tahun: '', tanggal: '' });
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 5 }, (_, i) => currentYear - i);

  return (
    <>
      <div className="page-header">
        <h1 className="page-title">Semua Aspirasi</h1>
      </div>

      <div className="filter-bar">
        <div className="filter-group">
          <span className="filter-label">Status</span>
          <select className="form-select" value={filters.status} onChange={e => updateFilter('status', e.target.value)}>
            <option value="">Semua</option>
            <option value="Menunggu">Menunggu</option>
            <option value="Proses">Proses</option>
            <option value="Selesai">Selesai</option>
          </select>
        </div>
        <div className="filter-group">
          <span className="filter-label">Kategori</span>
          <select className="form-select" value={filters.kategori_id} onChange={e => updateFilter('kategori_id', e.target.value)}>
            <option value="">Semua</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.ket_kategori}</option>)}
          </select>
        </div>
        <div className="filter-group">
          <span className="filter-label">Siswa</span>
          <input className="form-input" placeholder="NIS atau Nama" value={filters.siswa} onChange={e => updateFilter('siswa', e.target.value)} />
        </div>
        <div className="filter-group">
          <span className="filter-label">Bulan</span>
          <select className="form-select" value={filters.bulan} onChange={e => updateFilter('bulan', e.target.value)}>
            <option value="">Semua</option>
            {BULAN.map((b, i) => <option key={i} value={i + 1}>{b}</option>)}
          </select>
        </div>
        <div className="filter-group">
          <span className="filter-label">Tahun</span>
          <select className="form-select" value={filters.tahun} onChange={e => updateFilter('tahun', e.target.value)}>
            <option value="">Semua</option>
            {years.map(y => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>
        <div className="filter-group">
          <span className="filter-label">Tanggal</span>
          <input type="date" className="form-input" value={filters.tanggal} onChange={e => updateFilter('tanggal', e.target.value)} />
        </div>
        <button className="btn btn-sm btn-outline" onClick={resetFilters}>Reset</button>
      </div>

      {loading ? <LoadingSpinner /> : aspirasis.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📋</div>
          <div className="empty-state-text">Tidak ada aspirasi yang ditemukan.</div>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>No</th>
                <th>Tanggal</th>
                <th>Siswa</th>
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
                  <td>{a.siswa?.nama}<br /><small style={{ color: 'var(--text-muted)' }}>{a.nis}</small></td>
                  <td>{a.kategori?.ket_kategori}</td>
                  <td>{a.lokasi}</td>
                  <td><StatusBadge status={a.status} /></td>
                  <td><Link to={`/admin/aspirasi/${a.id}`} className="btn btn-sm btn-outline">Detail</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
