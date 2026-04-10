import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { useToast } from '../../hooks/useToast';

export default function AspirasiForm() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ kategori_id: '', lokasi: '', keterangan: '' });
  const [foto, setFoto] = useState(null);
  const [preview, setPreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const toast = useToast();

  useEffect(() => {
    api.get('/kategori').then(res => setCategories(res.data)).catch(() => {});
  }, []);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setErrors(prev => ({ ...prev, foto: ['Ukuran foto maksimal 2MB'] }));
      return;
    }
    setFoto(file);
    setPreview(URL.createObjectURL(file));
    setErrors(prev => ({ ...prev, foto: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append('kategori_id', form.kategori_id);
      fd.append('lokasi', form.lokasi);
      fd.append('keterangan', form.keterangan);
      if (foto) fd.append('foto', foto);

      await api.post('/aspirasi', fd, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      toast.success('Aspirasi berhasil dikirim!');
      navigate('/aspirasi');
    } catch (err) {
      if (err.response?.status === 422) {
        setErrors(err.response.data.errors || {});
      } else {
        toast.error('Gagal mengirim aspirasi. Silakan coba lagi.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="page-header">
        <h1 className="page-title">Kirim Aspirasi Baru</h1>
      </div>

      <div className="card-static" style={{ maxWidth: 640 }}>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Kategori Sarana</label>
            <select
              name="kategori_id"
              className="form-select"
              value={form.kategori_id}
              onChange={handleChange}
            >
              <option value="">-- Pilih Kategori --</option>
              {categories.map(c => (
                <option key={c.id} value={c.id}>{c.ket_kategori}</option>
              ))}
            </select>
            {errors.kategori_id && <span className="form-error">{errors.kategori_id[0]}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Lokasi</label>
            <input
              type="text"
              name="lokasi"
              className="form-input"
              placeholder="Contoh: Gedung A Lantai 2"
              value={form.lokasi}
              onChange={handleChange}
            />
            {errors.lokasi && <span className="form-error">{errors.lokasi[0]}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Keterangan</label>
            <textarea
              name="keterangan"
              className="form-textarea"
              placeholder="Jelaskan masalah yang Anda temui..."
              value={form.keterangan}
              onChange={handleChange}
              rows={4}
            />
            {errors.keterangan && <span className="form-error">{errors.keterangan[0]}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Foto (Opsional)</label>
            <div className="file-upload" onClick={() => document.getElementById('foto-input').click()}>
              <div className="file-upload-label">📷 Klik untuk pilih foto (JPG/PNG, maks 2MB)</div>
              <input
                id="foto-input"
                type="file"
                accept=".jpg,.jpeg,.png"
                onChange={handleFile}
                style={{ display: 'none' }}
              />
            </div>
            {preview && (
              <div className="file-preview">
                <img src={preview} alt="Preview" />
              </div>
            )}
            {errors.foto && <span className="form-error">{errors.foto[0]}</span>}
          </div>

          <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
            {submitting ? 'Mengirim...' : 'Kirim Aspirasi'}
          </button>
        </form>
      </div>
    </>
  );
}
