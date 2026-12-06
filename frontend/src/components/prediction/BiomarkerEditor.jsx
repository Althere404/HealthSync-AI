// import React from 'react';

const STANDARD_FIELDS = [
  { key: 'hba1c', label: 'HbA1c', unit: '%', step: '0.1', placeholder: '0.0' },
  { key: 'total_cholesterol', label: 'Total Cholesterol', unit: 'mg/dL', step: '1', placeholder: '000' },
  { key: 'hdl', label: 'HDL Cholesterol', unit: 'mg/dL', step: '1', placeholder: '00' },
  { key: 'systolic_bp', label: 'Systolic BP', unit: 'mmHg', step: '1', placeholder: '000' },
  { key: 'diastolic_bp', label: 'Diastolic BP', unit: 'mmHg', step: '1', placeholder: '00' },
  { key: 'bmi', label: 'BMI', unit: 'kg/m²', step: '0.1', placeholder: '00.0' },
];

export default function BiomarkerEditor({ biomarkers = {}, setBiomarkers }) {
  const currentBiomarkers = biomarkers || {};

  const handleInputChange = (key, rawValue) => {
    if (rawValue === '') {
      const updated = { ...currentBiomarkers };
      delete updated[key];
      setBiomarkers(updated);
      return;
    }

    const parsed = parseFloat(rawValue);
    setBiomarkers({
      ...currentBiomarkers,
      [key]: isNaN(parsed) ? rawValue : parsed,
    });
  };

  // Find any extra biomarkers found by OCR that are not in STANDARD_FIELDS
  const standardKeys = new Set(STANDARD_FIELDS.map((f) => f.key));
  const extraKeys = Object.keys(currentBiomarkers).filter((k) => !standardKeys.has(k));

  return (
    <div className="info-card" style={{ background: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid #e2e8f0', marginTop: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h3 style={{ margin: 0, fontSize: '18px', color: '#0f172a' }}>Biomarker Review & Editing</h3>
        <span style={{ fontSize: '12px', color: '#64748b' }}>
          Verify extracted values prior to running predictions
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '14px' }}>
        {STANDARD_FIELDS.map((field) => (
          <div key={field.key} style={{ display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#334155', marginBottom: '4px' }}>
              {field.label} <span style={{ color: '#64748b', fontWeight: '400' }}>({field.unit})</span>
            </label>
            <input
              type="number"
              step={field.step}
              placeholder={field.placeholder}
              value={currentBiomarkers[field.key] !== undefined ? currentBiomarkers[field.key] : ''}
              onChange={(e) => handleInputChange(field.key, e.target.value)}
              style={{
                padding: '8px 12px',
                borderRadius: '6px',
                border: '1px solid #cbd5e1',
                fontSize: '14px',
                outline: 'none',
              }}
            />
          </div>
        ))}
      </div>

      {extraKeys.length > 0 && (
        <div style={{ marginTop: '20px', borderTop: '1px dashed #e2e8f0', paddingTop: '14px' }}>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#475569' }}>Additional OCR Extracted Biomarkers</h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '12px' }}>
            {extraKeys.map((key) => (
              <div key={key} style={{ display: 'flex', flexDirection: 'column' }}>
                <label style={{ fontSize: '12px', fontWeight: '500', color: '#64748b', textTransform: 'capitalize' }}>
                  {key.replace(/_/g, ' ')}
                </label>
                <input
                  type="text"
                  value={currentBiomarkers[key] !== undefined ? currentBiomarkers[key] : ''}
                  onChange={(e) => handleInputChange(key, e.target.value)}
                  style={{
                    padding: '6px 10px',
                    borderRadius: '4px',
                    border: '1px solid #e2e8f0',
                    fontSize: '13px',
                    backgroundColor: '#f8fafc',
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}