export default function StatusBadge({ status }) {
  const cls = status === 'Menunggu' ? 'badge-menunggu'
    : status === 'Proses' ? 'badge-proses'
    : status === 'Selesai' ? 'badge-selesai' : '';
  return <span className={`badge ${cls}`}>{status}</span>;
}
