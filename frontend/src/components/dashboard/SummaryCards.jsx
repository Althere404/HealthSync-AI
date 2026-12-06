function formatPrediction(text) {
  if (!text || text === 'None') return <span style={{ color: '#94a3b8' }}>None</span>;

  const lower = text.toLowerCase();
  const badges = [];

  // Diabetes status
  if (lower.includes('diabetes: diabetes')) {
    badges.push({ label: 'Diabetes: Detected', color: '#dc2626', bg: '#fef2f2' });
  } else if (lower.includes('diabetes: prediabetes')) {
    badges.push({ label: 'Diabetes: Prediabetes', color: '#d97706', bg: '#fffbeb' });
  } else if (lower.includes('no_reported_diabetes')) {
    badges.push({ label: 'Diabetes: Clear', color: '#059669', bg: '#ecfdf5' });
  }

  // Cardiovascular history status
  if (lower.includes('cardiovascular history: reported_history')) {
    badges.push({ label: 'Cardio: History Reported', color: '#dc2626', bg: '#fef2f2' });
  } else if (lower.includes('no_reported_history')) {
    badges.push({ label: 'Cardio: No History', color: '#059669', bg: '#ecfdf5' });
  }

  // Fallback for custom or legacy string
  if (badges.length === 0) {
    return (
      <span style={{ fontSize: '14px', fontWeight: '600', color: '#1e293b' }}>
        {text}
      </span>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '6px' }}>
      {badges.map((b, idx) => (
        <span
          key={idx}
          style={{
            display: 'inline-block',
            fontSize: '12px',
            fontWeight: '600',
            color: b.color,
            background: b.bg,
            padding: '3px 8px',
            borderRadius: '4px',
            border: `1px solid ${b.color}30`,
          }}
        >
          {b.label}
        </span>
      ))}
    </div>
  );
}

export default function SummaryCards({ summary }) {
  if (!summary) return null;

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '16px',
        marginBottom: '20px',
      }}
    >
      {/* Total Reports */}
      <div
        style={{
          background: '#ffffff',
          borderRadius: '10px',
          padding: '20px',
          border: '1px solid #e2e8f0',
          textAlign: 'center',
          boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
        }}
      >
        <div style={{ fontSize: '28px', marginBottom: '4px' }}>📄</div>
        <div style={{ fontSize: '13px', fontWeight: '600', color: '#64748b', textTransform: 'uppercase' }}>
          Total Reports
        </div>
        <div style={{ fontSize: '26px', fontWeight: '700', color: '#0f172a', marginTop: '6px' }}>
          {summary.reports ?? 0}
        </div>
      </div>

      {/* Latest Prediction */}
      <div
        style={{
          background: '#ffffff',
          borderRadius: '10px',
          padding: '20px',
          border: '1px solid #e2e8f0',
          textAlign: 'center',
          boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
        }}
      >
        <div style={{ fontSize: '28px', marginBottom: '4px' }}>🩺</div>
        <div style={{ fontSize: '13px', fontWeight: '600', color: '#64748b', textTransform: 'uppercase' }}>
          Latest Assessment
        </div>
        <div style={{ marginTop: '4px' }}>{formatPrediction(summary.latest_prediction)}</div>
      </div>

      {/* Confidence */}
      <div
        style={{
          background: '#ffffff',
          borderRadius: '10px',
          padding: '20px',
          border: '1px solid #e2e8f0',
          textAlign: 'center',
          boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
        }}
      >
        <div style={{ fontSize: '28px', marginBottom: '4px' }}>🎯</div>
        <div style={{ fontSize: '13px', fontWeight: '600', color: '#64748b', textTransform: 'uppercase' }}>
          Model Confidence
        </div>
        <div style={{ fontSize: '26px', fontWeight: '700', color: '#0f766e', marginTop: '6px' }}>
          {summary.confidence !== undefined ? `${summary.confidence}%` : 'N/A'}
        </div>
      </div>
    </div>
  );
}