export default function Chip({ label, active, onClick, color }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: '8px 14px',
        borderRadius: 999,
        border: `1px solid ${active ? color : '#E4DFD3'}`,
        background: active ? color : '#FFFFFF',
        color: active ? '#fff' : '#1B2A2F',
        fontWeight: 600,
        fontSize: 13,
        cursor: 'pointer',
        margin: '0 8px 8px 0',
        transition: 'all 0.15s',
      }}
    >
      {label}
    </button>
  );
}
