import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function AspirasiDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [aspirasi, setAspirasi] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/aspirasi/${id}`)
      .then(res => setAspirasi(res.data))
      .catch(err => {
        if (err.response?.status === 403) setError('Anda tidak memiliki akses ke aspirasi ini.');
        else if (err.response?.status === 404) setError('Aspirasi tidak ditemukan.');
        else setError('Gagal memuat data.');
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <LoadingSpinner />;

  if (error) {
    return (
      <div className="card-static" style={{ textAlign: 'center', padding: '3rem' }}>
        <p style={{ marginBottom: '1rem', color: 'var(--error)' }}>{error}</p>
        <Link to="/aspirasi" className="btn btn-outline">Kembali ke Daftar</Link>
      </div>
    );
  }

  return (
    <>
      <div className="page-header">
        <h1 className="page-title">Detail Aspirasi</h1>
        <Link to="/aspirasi" className="btn btn-outline">← Kembali</Link>
      </div>

      <div className="card-static">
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

        <div className="detail-section">
          <div className="detail-section-title">Feedback Admin</div>
          {aspirasi.feedback ? (
            <div className="feedback-card">{aspirasi.feedback}</div>
          ) : (
            <p className="feedback-empty">Belum ada feedback dari admin.</p>
          )}
        </div>
      </div>
    </>
  );
}
