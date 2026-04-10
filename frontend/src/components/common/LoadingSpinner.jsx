export default function LoadingSpinner({ fullPage = false }) {
  return (
    <div className={`spinner-container ${fullPage ? 'spinner-fullpage' : ''}`}>
      <div className="spinner" />
    </div>
  );
}
