import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export default function Register() {
  const [form, setForm] = useState({
    nis: '', nama: '', kelas: '', password: '', password_confirmation: ''
  });
  const [error, setError] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setErrors({});
    setSubmitting(true);
    try {
      await register(form);
      navigate('/dashboard');
    } catch (err) {
      if (err.response?.status === 422) {
        setErrors(err.response.data.errors || {});
      } else {
        setError('Koneksi gagal, silakan coba lagi.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const fields = [
    { name: 'nis', label: 'NIS (Nomor Induk Siswa)', placeholder: 'Contoh: 1234567890', type: 'text' },
    { name: 'nama', label: 'Nama Lengkap', placeholder: 'Nama lengkap Anda', type: 'text' },
    { name: 'kelas', label: 'Kelas', placeholder: 'Contoh: XII RPL 1', type: 'text' },
    { name: 'password', label: 'Password', placeholder: 'Minimal 6 karakter', type: 'password' },
    { name: 'password_confirmation', label: 'Konfirmasi Password', placeholder: 'Ulangi password', type: 'password' },
  ];

  return (
    <>
      <h2 className="auth-title">Daftar Akun Siswa</h2>
      <p className="auth-subtitle">Buat akun baru untuk mulai menyampaikan aspirasi</p>

      {error && <div className="auth-error">{error}</div>}

      <form onSubmit={handleSubmit}>
        {fields.map(f => (
          <div className="form-group" key={f.name}>
            <label className="form-label">{f.label}</label>
            <input
              type={f.type}
              name={f.name}
              className="form-input"
              placeholder={f.placeholder}
              value={form[f.name]}
              onChange={handleChange}
            />
            {errors[f.name] && <span className="form-error">{errors[f.name][0]}</span>}
          </div>
        ))}

        <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
          {submitting ? 'Memproses...' : 'Daftar'}
        </button>
      </form>

      <div className="auth-footer">
        Sudah punya akun? <Link to="/login">Masuk di sini</Link>
      </div>
    </>
  );
}
