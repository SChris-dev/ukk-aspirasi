import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export default function Login() {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setErrors({});
    setSubmitting(true);
    try {
      const data = await login(identifier, password);
      navigate(data.role === 'admin' ? '/admin/dashboard' : '/dashboard');
    } catch (err) {
      if (err.response?.status === 422) {
        setErrors(err.response.data.errors || {});
      } else if (err.response?.status === 401) {
        setError('Kredensial tidak valid.');
      } else {
        setError('Koneksi gagal, silakan coba lagi.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <h2 className="auth-title">Masuk</h2>
      <p className="auth-subtitle">Masukkan NIS atau username Anda</p>

      {error && <div className="auth-error">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">NIS atau Username</label>
          <input
            type="text"
            className="form-input"
            placeholder="Masukkan NIS atau username"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            autoFocus
          />
          {errors.identifier && <span className="form-error">{errors.identifier[0]}</span>}
        </div>

        <div className="form-group">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-input"
            placeholder="Masukkan password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {errors.password && <span className="form-error">{errors.password[0]}</span>}
        </div>

        <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
          {submitting ? 'Memproses...' : 'Masuk'}
        </button>
      </form>

      <div className="auth-footer">
        Belum punya akun? <Link to="/register">Daftar di sini</Link>
      </div>
    </>
  );
}
