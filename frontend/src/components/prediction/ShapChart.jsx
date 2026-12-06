export default function ShapChart({ shapData }) {
  if (!shapData || (!shapData.diabetes && !shapData.cardiovascular)) {
    return null;
  }

  const renderSection = (title, items, themeColor) => {
    if (!items || items.length === 0) return null;

    // Find maximum absolute value to scale progress bars
    const maxVal = Math.max(...items.map((i) => Math.abs(i.shap_value)), 0.05);

    return (
      <div style={{ marginBottom: "20px" }}>
        <h4 style={{ margin: "0 0 10px 0", fontSize: "14px", color: themeColor, fontWeight: "700" }}>
          {title}
        </h4>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {items.map((item, idx) => {
            const isPositive = item.shap_value > 0;
            const barWidth = Math.min((Math.abs(item.shap_value) / maxVal) * 100, 100);
            const barColor = isPositive ? "#ef4444" : "#10b981"; // Red = Increases Risk, Green = Lowers/Protective

            return (
              <div
                key={idx}
                style={{
                  background: "#f8fafc",
                  borderRadius: "6px",
                  padding: "8px 12px",
                  border: "1px solid #e2e8f0",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", marginBottom: "4px" }}>
                  <span style={{ fontWeight: "600", color: "#1e293b" }}>
                    {item.label}: <span style={{ color: "#475569", fontWeight: "400" }}>{item.value}</span>
                  </span>
                  <span style={{ fontWeight: "700", color: barColor }}>
                    {item.shap_value > 0 ? `+${item.shap_value}` : item.shap_value}
                  </span>
                </div>

                {/* Relative Bar */}
                <div style={{ height: "6px", background: "#e2e8f0", borderRadius: "3px", overflow: "hidden" }}>
                  <div
                    style={{
                      width: `${barWidth}%`,
                      height: "100%",
                      background: barColor,
                      borderRadius: "3px",
                      transition: "width 0.4s ease",
                    }}
                  />
                </div>
                <div style={{ fontSize: "11px", color: "#64748b", marginTop: "4px" }}>
                  {item.impact}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div
      style={{
        background: "#ffffff",
        border: "1px solid #e2e8f0",
        borderRadius: "8px",
        padding: "20px",
        marginTop: "16px",
      }}
    >
      <div style={{ borderBottom: "1px solid #f1f5f9", paddingBottom: "10px", marginBottom: "16px" }}>
        <h3 style={{ margin: 0, fontSize: "16px", color: "#0f172a" }}>
          Feature Attribution & Model Explainability (SHAP)
        </h3>
        <p style={{ margin: "4px 0 0 0", fontSize: "12px", color: "#64748b" }}>
          Shows how each biomarker shifted the random forest predictions (Red: increased predicted class probability; Green: reduced probability).
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
        {renderSection("Diabetes Model Impact", shapData.diabetes, "#0f766e")}
        {renderSection("Cardiovascular Model Impact", shapData.cardiovascular, "#0369a1")}
      </div>
    </div>
  );
}