/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from 'react';
import api from '../../api/api';

// Lightweight parser to convert markdown into styled React UI elements
function renderFormattedGuidance(text) {
  if (!text) return null;

  const lines = text.split('\n');
  const elements = [];
  let currentList = [];

  const flushList = () => {
    if (currentList.length > 0) {
      elements.push(
        <ul key={`list-${elements.length}`} style={{ margin: '8px 0 16px 20px', padding: 0, color: '#334155' }}>
          {currentList.map((item, idx) => (
            <li key={idx} style={{ marginBottom: '6px', lineHeight: '1.5', fontSize: '14px' }}>
              {item}
            </li>
          ))}
        </ul>
      );
      currentList = [];
    }
  };

  lines.forEach((line, index) => {
    const trimmed = line.trim();
    if (!trimmed) {
      flushList();
      return;
    }

    // Markdown H3 / H4 (e.g. ### Evidence-Based...)
    if (trimmed.startsWith('###') || trimmed.startsWith('##')) {
      flushList();
      const title = trimmed.replace(/^#+\s*/, '');
      elements.push(
        <h4
          key={`h-${index}`}
          style={{
            margin: '16px 0 8px 0',
            color: '#0f766e',
            fontSize: '15px',
            fontWeight: '700',
            borderBottom: '1px solid #ccfbf1',
            paddingBottom: '4px',
          }}
        >
          {title}
        </h4>
      );
      return;
    }

    // Bullet points (e.g. - Prioritize...)
    if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      const content = trimmed.substring(2);
      currentList.push(formatInlineBold(content));
      return;
    }

    // Disclaimer / Notice footer (e.g. *Notice: ...*)
    if (trimmed.startsWith('*') && trimmed.endsWith('*') && !trimmed.startsWith('**')) {
      flushList();
      const noticeText = trimmed.replace(/^\*|\*$/g, '');
      elements.push(
        <div
          key={`notice-${index}`}
          style={{
            marginTop: '16px',
            padding: '10px 14px',
            background: '#f8fafc',
            borderLeft: '4px solid #94a3b8',
            borderRadius: '4px',
            fontSize: '12px',
            color: '#64748b',
            fontStyle: 'italic',
          }}
        >
          {noticeText}
        </div>
      );
      return;
    }

    // Section headers like **1. Dietary Guidelines:**
    if (trimmed.startsWith('**') && trimmed.endsWith('**')) {
      flushList();
      const headerText = trimmed.replace(/\*\*/g, '');
      elements.push(
        <div
          key={`subhead-${index}`}
          style={{
            marginTop: '14px',
            marginBottom: '6px',
            fontWeight: '700',
            fontSize: '14px',
            color: '#1e293b',
          }}
        >
          {headerText}
        </div>
      );
      return;
    }

    // Regular paragraph text
    flushList();
    elements.push(
      <p key={`p-${index}`} style={{ margin: '6px 0', fontSize: '14px', color: '#334155', lineHeight: '1.5' }}>
        {formatInlineBold(trimmed)}
      </p>
    );
  });

  flushList();
  return elements;
}

// Replaces **bold text** with <strong> tags
function formatInlineBold(str) {
  if (!str.includes('**')) return str;
  const parts = str.split('**');
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} style={{ color: '#0f172a' }}>
        {part}
      </strong>
    ) : (
      part
    )
  );
}

export default function RecommendationCard({ patientId, initialData, data }) {
  const [recommendation, setRecommendation] = useState(null);
  const [updatedAt, setUpdatedAt] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const sourceData = initialData || data;
    if (sourceData) {
      if (typeof sourceData === 'string') {
        setRecommendation(sourceData);
      } else if (sourceData.recommendation) {
        setRecommendation(sourceData.recommendation);
        setUpdatedAt(sourceData.updated_at);
      }
    }
  }, [initialData, data]);

  useEffect(() => {
    if (!patientId || recommendation) return;

    const fetchCached = async () => {
      try {
        const res = await api.get(`/patients/${patientId}/recommendation`);
        if (res.data?.status === 'success' && res.data?.recommendation) {
          setRecommendation(res.data.recommendation);
          setUpdatedAt(res.data.updated_at);
        }
      } catch (err) {
        console.warn('Cached recommendation fetch failed:', err);
      }
    };

    fetchCached();
  }, [patientId, recommendation]);

  const handleRefresh = async () => {
    if (!patientId) return;
    setLoading(true);
    setError(null);
    try {
      const res = await api.post(`/patients/${patientId}/recommendation/refresh`);
      if (res.data?.status === 'success') {
        setRecommendation(res.data.recommendation);
        setUpdatedAt(res.data.updated_at);
      }
    } catch (err) {
      console.error('Refresh recommendation error:', err);
      setError('Failed to refresh recommendation. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        background: '#ffffff',
        borderRadius: '10px',
        border: '1px solid #e2e8f0',
        padding: '24px',
        marginTop: '24px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.04)',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid #f1f5f9',
          paddingBottom: '14px',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <div>
          <h3 style={{ margin: 0, fontSize: '18px', color: '#0f172a', fontWeight: '700' }}>
            AI Lifestyle & Clinical Guidance
          </h3>
          {updatedAt && (
            <span style={{ fontSize: '12px', color: '#64748b' }}>Last saved: {updatedAt}</span>
          )}
        </div>
        {patientId && (
          <button
            onClick={handleRefresh}
            disabled={loading}
            style={{
              padding: '8px 16px',
              backgroundColor: loading ? '#94a3b8' : '#2563eb',
              color: '#ffffff',
              border: 'none',
              borderRadius: '6px',
              cursor: loading ? 'not-allowed' : 'pointer',
              fontSize: '13px',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'background-color 0.2s',
            }}
          >
            {loading ? 'Refreshing Guidance...' : '🔄 Refresh Recommendations'}
          </button>
        )}
      </div>

      {error && (
        <div
          style={{
            margin: '14px 0',
            padding: '10px 14px',
            background: '#fef2f2',
            border: '1px solid #fecaca',
            borderRadius: '6px',
            color: '#991b1b',
            fontSize: '13px',
          }}
        >
          {error}
        </div>
      )}

      {recommendation ? (
        <div style={{ marginTop: '16px' }}>{renderFormattedGuidance(recommendation)}</div>
      ) : (
        <div style={{ textAlign: 'center', padding: '32px 16px', color: '#64748b' }}>
          <p style={{ margin: '0 0 14px 0', fontSize: '14px' }}>
            No recommendations saved yet for this patient.
          </p>
          {patientId && (
            <button
              onClick={handleRefresh}
              disabled={loading}
              style={{
                padding: '8px 18px',
                backgroundColor: '#0f766e',
                color: '#fff',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: '600',
              }}
            >
              {loading ? 'Generating...' : 'Generate Guidance'}
            </button>
          )}
        </div>
      )}
    </div>
  );
}