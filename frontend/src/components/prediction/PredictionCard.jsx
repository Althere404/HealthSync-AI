// // import React from 'react';

// const formatLabel = (label) => {
//   if (!label) return 'Not Available';
//   return label
//     .split('_')
//     .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
//     .join(' ');
// };

// export default function PredictionCard({ prediction }) {
//   if (!prediction) {
//     return (
//       <div style={{ padding: '24px', textAlign: 'center', background: '#f8fafc', borderRadius: '8px', border: '1px dashed #cbd5e1', marginTop: '16px' }}>
//         <p style={{ color: '#64748b', margin: 0, fontSize: '14px' }}>
//           No assessment available. Enter or confirm biomarkers above and click "Run Assessment".
//         </p>
//       </div>
//     );
//   }

//   const diabetesLabel = prediction.diabetes?.prediction || prediction.diabetes_prediction || 'N/A';
//   const diabetesProbs = prediction.diabetes?.probabilities || prediction.diabetes_probabilities || {};

//   const cardioLabel = prediction.cardiovascular?.prediction || prediction.cardiovascular_prediction || 'N/A';
//   const cardioProbs = prediction.cardiovascular?.probabilities || prediction.cardiovascular_probabilities || {};

//   const topFactors = prediction.top_factors || [];
//   const disclaimer = prediction.model_disclaimer || "Statistical model output based on NHANES survey patterns. Not a clinical diagnosis.";

//   return (
//     <div style={{ background: '#ffffff', padding: '24px', borderRadius: '8px', border: '1px solid #e2e8f0', marginTop: '20px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
//       <h3 style={{ margin: '0 0 16px 0', borderBottom: '1px solid #f1f5f9', paddingBottom: '12px', color: '#0f172a' }}>
//         Machine Learning Health Assessment
//       </h3>
      
//       <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px', marginBottom: '20px' }}>
//         {/* Diabetes Assessment */}
//         <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
//           <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Model 1: Diabetes</span>
//           <p style={{ fontSize: '18px', fontWeight: '700', color: '#0f766e', margin: '8px 0 12px 0' }}>
//             {formatLabel(diabetesLabel)}
//           </p>
//           <div style={{ fontSize: '13px' }}>
//             <div style={{ fontWeight: '600', color: '#334155', marginBottom: '6px' }}>Class Probabilities:</div>
//             {Object.keys(diabetesProbs).length > 0 ? (
//               Object.entries(diabetesProbs).map(([cat, prob]) => (
//                 <div key={cat} style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 0', borderBottom: '1px dotted #e2e8f0' }}>
//                   <span style={{ color: '#475569' }}>{formatLabel(cat)}</span>
//                   <span style={{ fontWeight: '600' }}>{prob}%</span>
//                 </div>
//               ))
//             ) : (
//               <span style={{ color: '#94a3b8' }}>No probabilities returned</span>
//             )}
//           </div>
//         </div>

//         {/* Cardiovascular Assessment */}
//         <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
//           <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Model 2: Cardiovascular History</span>
//           <p style={{ fontSize: '18px', fontWeight: '700', color: '#0369a1', margin: '8px 0 12px 0' }}>
//             {formatLabel(cardioLabel)}
//           </p>
//           <div style={{ fontSize: '13px' }}>
//             <div style={{ fontWeight: '600', color: '#334155', marginBottom: '6px' }}>Class Probabilities:</div>
//             {Object.keys(cardioProbs).length > 0 ? (
//               Object.entries(cardioProbs).map(([cat, prob]) => (
//                 <div key={cat} style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 0', borderBottom: '1px dotted #e2e8f0' }}>
//                   <span style={{ color: '#475569' }}>{formatLabel(cat)}</span>
//                   <span style={{ fontWeight: '600' }}>{prob}%</span>
//                 </div>
//               ))
//             ) : (
//               <span style={{ color: '#94a3b8' }}>No probabilities returned</span>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Primary Contributing Factors */}
//       {topFactors.length > 0 && (
//         <div style={{ marginBottom: '20px' }}>
//           <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#1e293b' }}>Significant Biomarker Indicators</h4>
//           <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
//             {topFactors.map((item, idx) => (
//               <div key={idx} style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '4px', padding: '6px 12px', fontSize: '13px' }}>
//                 <span style={{ fontWeight: '600', color: '#1e40af' }}>{item.factor}: </span>
//                 <span>{item.value}</span>
//                 <span style={{ color: '#64748b', marginLeft: '6px' }}>({item.impact})</span>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}

//       {/* Model Disclaimer */}
//       <div style={{ background: '#fffbeb', border: '1px solid #fef3c7', padding: '12px', borderRadius: '6px', fontSize: '12px', color: '#92400e', lineHeight: '1.4' }}>
//         <strong>Academic Notice:</strong> {disclaimer}
//       </div>
//     </div>
//   );
// }

import ShapChart from "./ShapChart";

const formatLabel = (label) => {
  if (!label) return "Not Available";
  return label
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

export default function PredictionCard({ prediction }) {
  if (!prediction) {
    return (
      <div
        style={{
          padding: "24px",
          textAlign: "center",
          background: "#f8fafc",
          borderRadius: "8px",
          border: "1px dashed #cbd5e1",
          marginTop: "16px",
        }}
      >
        <p style={{ color: "#64748b", margin: 0, fontSize: "14px" }}>
          No assessment available. Enter or confirm biomarkers above and click "Run Assessment".
        </p>
      </div>
    );
  }

  const diabetesLabel = prediction.diabetes?.prediction || prediction.diabetes_prediction || "N/A";
  const diabetesProbs = prediction.diabetes?.probabilities || prediction.diabetes_probabilities || {};

  const cardioLabel = prediction.cardiovascular?.prediction || prediction.cardiovascular_prediction || "N/A";
  const cardioProbs = prediction.cardiovascular?.probabilities || prediction.cardiovascular_probabilities || {};

  const topFactors = prediction.top_factors || [];
  const disclaimer = prediction.model_disclaimer || "Statistical model output based on NHANES survey patterns. Not a clinical diagnosis.";
  const shapExplanations = prediction.shap_explanations || null;

  return (
    <div
      style={{
        background: "#ffffff",
        padding: "24px",
        borderRadius: "8px",
        border: "1px solid #e2e8f0",
        marginTop: "20px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
      }}
    >
      <h3 style={{ margin: "0 0 16px 0", borderBottom: "1px solid #f1f5f9", paddingBottom: "12px", color: "#0f172a" }}>
        Machine Learning Health Assessment
      </h3>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px", marginBottom: "20px" }}>
        {/* Diabetes Assessment */}
        <div style={{ background: "#f8fafc", padding: "16px", borderRadius: "6px", border: "1px solid #e2e8f0" }}>
          <span style={{ fontSize: "12px", fontWeight: "bold", color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px" }}>
            Model 1: Diabetes
          </span>
          <p style={{ fontSize: "18px", fontWeight: "700", color: "#0f766e", margin: "8px 0 12px 0" }}>
            {formatLabel(diabetesLabel)}
          </p>
          <div style={{ fontSize: "13px" }}>
            <div style={{ fontWeight: "600", color: "#334155", marginBottom: "6px" }}>Class Probabilities:</div>
            {Object.keys(diabetesProbs).length > 0 ? (
              Object.entries(diabetesProbs).map(([cat, prob]) => (
                <div key={cat} style={{ display: "flex", justifyContent: "space-between", padding: "3px 0", borderBottom: "1px dotted #e2e8f0" }}>
                  <span style={{ color: "#475569" }}>{formatLabel(cat)}</span>
                  <span style={{ fontWeight: "600" }}>{prob}%</span>
                </div>
              ))
            ) : (
              <span style={{ color: "#94a3b8" }}>No probabilities returned</span>
            )}
          </div>
        </div>

        {/* Cardiovascular Assessment */}
        <div style={{ background: "#f8fafc", padding: "16px", borderRadius: "6px", border: "1px solid #e2e8f0" }}>
          <span style={{ fontSize: "12px", fontWeight: "bold", color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px" }}>
            Model 2: Cardiovascular History
          </span>
          <p style={{ fontSize: "18px", fontWeight: "700", color: "#0369a1", margin: "8px 0 12px 0" }}>
            {formatLabel(cardioLabel)}
          </p>
          <div style={{ fontSize: "13px" }}>
            <div style={{ fontWeight: "600", color: "#334155", marginBottom: "6px" }}>Class Probabilities:</div>
            {Object.keys(cardioProbs).length > 0 ? (
              Object.entries(cardioProbs).map(([cat, prob]) => (
                <div key={cat} style={{ display: "flex", justifyContent: "space-between", padding: "3px 0", borderBottom: "1px dotted #e2e8f0" }}>
                  <span style={{ color: "#475569" }}>{formatLabel(cat)}</span>
                  <span style={{ fontWeight: "600" }}>{prob}%</span>
                </div>
              ))
            ) : (
              <span style={{ color: "#94a3b8" }}>No probabilities returned</span>
            )}
          </div>
        </div>
      </div>

      {/* Primary Contributing Factors (SHAP Top Factors) */}
      {topFactors.length > 0 && (
        <div style={{ marginBottom: "20px" }}>
          <h4 style={{ margin: "0 0 10px 0", fontSize: "14px", color: "#1e293b" }}>Key Contributing Biomarkers (SHAP)</h4>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {topFactors.map((item, idx) => (
              <div
                key={idx}
                style={{
                  background: item.shap_value > 0 ? "#fef2f2" : "#f0fdf4",
                  border: `1px solid ${item.shap_value > 0 ? "#fecaca" : "#bbf7d0"}`,
                  borderRadius: "6px",
                  padding: "8px 12px",
                  fontSize: "13px",
                }}
              >
                <div style={{ fontWeight: "600", color: "#0f172a" }}>{item.factor}: {item.value}</div>
                <div style={{ color: item.shap_value > 0 ? "#b91c1c" : "#15803d", fontSize: "11px", marginTop: "2px" }}>
                  {item.impact}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Visual SHAP Chart */}
      {shapExplanations && <ShapChart shapData={shapExplanations} />}

      {/* Model Disclaimer */}
      <div
        style={{
          background: "#fffbeb",
          border: "1px solid #fef3c7",
          padding: "12px",
          borderRadius: "6px",
          fontSize: "12px",
          color: "#92400e",
          lineHeight: "1.4",
          marginTop: "16px",
        }}
      >
        <strong>Academic Notice:</strong> {disclaimer}
      </div>
    </div>
  );
}