import { useState, useEffect } from 'react';
import api from '../../services/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { useToast } from '../../hooks/useToast';

export default function KategoriManage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newKategori, setNewKategori] = useState('');
  const [addError, setAddError] = useState('');
  const [adding, setAdding] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editValue, setEditValue] = useState('');
  const [editError, setEditError] = useState('');
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const toast = useToast();

  const fetchCategories = () => {
    api.get('/kategori').then(res => setCategories(res.data)).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { fetchCategories(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    setAddError('');
    setAdding(true);
    try {
      await api.post('/admin/kategori', { ket_kategori: newKategori });
      setNewKategori('');
      toast.success('Kategori berhasil ditambahkan!');
      fetchCategories();
    } catch (err) {
      if (err.response?.status === 422) {
        setAddError(err.response.data.errors?.ket_kategori?.[0] || 'Gagal menambah kategori.');
      } else {
        toast.error('Gagal menambah kategori.');
      }
    } finally {
      setAdding(false);
    }
  };

  const startEdit = (cat) => {
    setEditId(cat.id);
    setEditValue(cat.ket_kategori);
    setEditError('');
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditValue('');
    setEditError('');
  };

  const handleEdit = async () => {
    setEditError('');
    setSaving(true);
    try {
      await api.put(`/admin/kategori/${editId}`, { ket_kategori: editValue });
      toast.success('Kategori berhasil diperbarui!');
      cancelEdit();
      fetchCategories();
    } catch (err) {
      if (err.response?.status === 422) {
        setEditError(err.response.data.errors?.ket_kategori?.[0] || 'Gagal update.');
      } else {
        toast.error('Gagal memperbarui kategori.');
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/admin/kategori/${confirmDelete.id}`);
      toast.success('Kategori berhasil dihapus!');
      setConfirmDelete(null);
      fetchCategories();
    } catch (err) {
      if (err.response?.status === 409) {
        toast.error('Kategori tidak bisa dihapus karena masih digunakan oleh aspirasi.');
      } else {
        toast.error('Gagal menghapus kategori.');
      }
      setConfirmDelete(null);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <>
      <div className="page-header">
        <h1 className="page-title">Kelola Kategori</h1>
      </div>

      <div className="card-static" style={{ marginBottom: '1.5rem', maxWidth: 500 }}>
        <h3 style={{ marginBottom: '1rem' }}>Tambah Kategori</h3>
        <form onSubmit={handleAdd}>
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
            <div style={{ flex: 1 }}>
              <input
                className="form-input"
                placeholder="Nama kategori baru"
                value={newKategori}
                onChange={e => setNewKategori(e.target.value)}
              />
              {addError && <span className="form-error">{addError}</span>}
            </div>
            <button type="submit" className="btn btn-primary" disabled={adding}>
              {adding ? '...' : 'Tambah'}
            </button>
          </div>
        </form>
      </div>

      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr>
              <th>No</th>
              <th>Nama Kategori</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat, i) => (
              <tr key={cat.id}>
                <td>{i + 1}</td>
                <td>
                  {editId === cat.id ? (
                    <div>
                      <div className="inline-edit">
                        <input
                          className="form-input"
                          value={editValue}
                          onChange={e => setEditValue(e.target.value)}
                          autoFocus
                        />
                        <button className="btn btn-sm btn-primary" onClick={handleEdit} disabled={saving}>
                          {saving ? '...' : 'Simpan'}
                        </button>
                        <button className="btn btn-sm btn-outline" onClick={cancelEdit}>Batal</button>
                      </div>
                      {editError && <span className="form-error">{editError}</span>}
                    </div>
                  ) : (
                    cat.ket_kategori
                  )}
                </td>
                <td>
                  {editId !== cat.id && (
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="btn btn-sm btn-secondary" onClick={() => startEdit(cat)}>Edit</button>
                      <button className="btn btn-sm btn-danger" onClick={() => setConfirmDelete(cat)}>Hapus</button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {confirmDelete && (
        <div className="confirm-overlay">
          <div className="confirm-dialog">
            <h3 className="confirm-title">Hapus Kategori</h3>
            <p className="confirm-message">
              Yakin ingin menghapus kategori "{confirmDelete.ket_kategori}"?
            </p>
            <div className="confirm-actions">
              <button className="btn btn-outline" onClick={() => setConfirmDelete(null)}>Batal</button>
              <button className="btn btn-danger" onClick={handleDelete}>Hapus</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
