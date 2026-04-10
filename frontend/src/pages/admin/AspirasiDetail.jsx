import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../services/api';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { useToast } from '../../hooks/useToast';

export default function AdminAspirasiDetail() {
  const { id } = useParams();
  const toast = useToast();
  const [aspirasi, setAspirasi] = useState(null);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ status: '', feedback: '' });
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const fetchData = () => {
    setLoading(true);
    api.get(`/aspirasi/${id}`)
      .then(res => {
        setAspirasi(res.data);
        setForm({ status: res.data.status, feedback: res.data.feedback || '' });
      })
      .catch(() => toast.error('Gagal memuat data aspirasi.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchData(); }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setSubmitting(true);
    try {
      const res = await api.put(`/admin/aspirasi/${id}`, form);
      setAspirasi(res.data);
      setForm({ status: res.data.status, feedback: res.data.feedback || '' });
      toast.success('Aspirasi berhasil diperbarui!');
    } catch (err) {
      if (err.response?.status === 422) {
        setErrors(err.response.data.errors || {});
      } else {
        toast.error('Gagal memperbarui aspirasi.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!aspirasi) return null;

  return (
    <>
      <div className="page-header">
        <h1 className="page-title">Detail Aspirasi #{aspirasi.id}</h1>
        <Link to="/admin/aspirasi" className="btn btn-outline">← Kembali</Link>
      </div>

      <div className="card-static" style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <h2 style={{ margin: 0 }}>{aspirasi.kategori?.ket_kategori}</h2>
          <StatusBadge status={aspirasi.status} />
        </div>

        <div className="detail-grid">
          <div className="detail-item">
            <span className="detail-label">Tanggal Kirim</span>
            <span className="detail-value">{new Date(aspirasi.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Lokasi</span>
            <span className="detail-value">{aspirasi.lokasi}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">NIS</span>
            <span className="detail-value">{aspirasi.nis}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Nama Siswa</span>
            <span className="detail-value">{aspirasi.siswa?.nama}</span>
          </div>
        </div>

        <div className="detail-section">
          <div className="detail-section-title">Keterangan</div>
          <p>{aspirasi.keterangan}</p>
        </div>

        {aspirasi.foto_url && (
          <div className="detail-section">
            <div className="detail-section-title">Foto</div>
            <a href={aspirasi.foto_url} target="_blank" rel="noopener noreferrer">
              <img src={aspirasi.foto_url} alt="Foto aspirasi" className="detail-image" />
            </a>
          </div>
        )}
      </div>

      <div className="card-static">
        <h3 style={{ marginBottom: '1rem' }}>Update Status & Feedback</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Status</label>
            <select
              className="form-select"
              value={form.status}
              onChange={e => setForm(prev => ({ ...prev, status: e.target.value }))}
            >
              <option value="Menunggu">Menunggu</option>
              <option value="Proses">Proses</option>
              <option value="Selesai">Selesai</option>
            </select>
            {errors.status && <span className="form-error">{errors.status[0]}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">Feedback</label>
            <textarea
              className="form-textarea"
              placeholder="Tulis umpan balik untuk siswa..."
              value={form.feedback}
              onChange={e => setForm(prev => ({ ...prev, feedback: e.target.value }))}
              rows={3}
            />
            {errors.feedback && <span className="form-error">{errors.feedback[0]}</span>}
          </div>
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Menyimpan...' : 'Simpan Perubahan'}
          </button>
        </form>
      </div>
    </>
  );
}
