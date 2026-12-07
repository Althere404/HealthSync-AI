/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getStoredUser } from "../api/api";
import AuthModal from "../components/auth/AuthModal";

export default function Home() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);

  useEffect(() => {
    setCurrentUser(getStoredUser());
  }, []);

  return (
    <div style={{ maxWidth: "1140px", margin: "0 auto", padding: "16px 0 48px" }}>
      {/* Hero Section */}
      <div
        style={{
          background: "linear-gradient(135deg, #0f766e 0%, #0d9488 50%, #0284c7 100%)",
          borderRadius: "16px",
          padding: "48px 40px",
          color: "#ffffff",
          boxShadow: "0 10px 25px -5px rgba(15, 118, 110, 0.25)",
          marginBottom: "36px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ maxWidth: "680px", position: "relative", zIndex: 1 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "4px 12px",
              borderRadius: "20px",
              background: "rgba(255, 255, 255, 0.18)",
              backdropFilter: "blur(4px)",
              fontSize: "12px",
              fontWeight: "600",
              letterSpacing: "0.5px",
              marginBottom: "16px",
            }}
          >
            <span>🔬</span> NHANES 2017-2018 EPIDEMIOLOGICAL COHORT
          </div>

          <h1
            style={{
              fontSize: "36px",
              fontWeight: "800",
              color: "#ffffff",
              lineHeight: 1.2,
              marginBottom: "16px",
            }}
          >
            Intelligent Health Risk Pattern & Longitudinal Biomarker System
          </h1>

          <p
            style={{
              fontSize: "16px",
              color: "#e0f2fe",
              lineHeight: 1.6,
              marginBottom: "28px",
            }}
          >
            HealthSync AI pairs dual predictive survey modeling with real-time SHAP explainability,
            automated lab report OCR, and cloud-hosted historical health trajectory tracking.
          </p>

          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
            {currentUser?.patient_id ? (
              <>
                <button
                  onClick={() => navigate(`/dashboard/${currentUser.patient_id}`)}
                  style={{
                    backgroundColor: "#ffffff",
                    color: "#0f766e",
                    border: "none",
                    padding: "12px 24px",
                    borderRadius: "8px",
                    fontWeight: "700",
                    fontSize: "15px",
                    cursor: "pointer",
                    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                  }}
                >
                  📊 Go to My Dashboard
                </button>
                <button
                  onClick={() => navigate("/reports")}
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.15)",
                    color: "#ffffff",
                    border: "1px solid rgba(255, 255, 255, 0.4)",
                    padding: "12px 24px",
                    borderRadius: "8px",
                    fontWeight: "600",
                    fontSize: "15px",
                    cursor: "pointer",
                    backdropFilter: "blur(4px)",
                  }}
                >
                  ☁️ Access Report Cloud
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setShowAuthModal(true)}
                  style={{
                    backgroundColor: "#ffffff",
                    color: "#0f766e",
                    border: "none",
                    padding: "12px 24px",
                    borderRadius: "8px",
                    fontWeight: "700",
                    fontSize: "15px",
                    cursor: "pointer",
                    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                  }}
                >
                  Get Started / Sign In
                </button>
                <button
                  onClick={() => navigate("/patients")}
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.15)",
                    color: "#ffffff",
                    border: "1px solid rgba(255, 255, 255, 0.4)",
                    padding: "12px 24px",
                    borderRadius: "8px",
                    fontWeight: "600",
                    fontSize: "15px",
                    cursor: "pointer",
                    backdropFilter: "blur(4px)",
                  }}
                >
                  Clinical Directory
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Core Architectural Pillars */}
      <div style={{ marginBottom: "36px" }}>
        <h2 style={{ fontSize: "20px", color: "#0f172a", marginBottom: "8px" }}>
          Core Clinical & System Capabilities
        </h2>
        <p style={{ fontSize: "14px", color: "#64748b", margin: "0 0 20px 0" }}>
          Engineered for full-stack transparency, predictive evaluation, and automated diagnostics.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px",
          }}
        >
          {/* Card 1 */}
          <div
            style={{
              background: "#ffffff",
              padding: "24px",
              borderRadius: "12px",
              border: "1px solid #e2e8f0",
              boxShadow: "0 1px 3px rgba(0,0,0,0.03)",
            }}
          >
            <div style={{ fontSize: "28px", marginBottom: "12px" }}>🧠</div>
            <h3 style={{ fontSize: "16px", color: "#0f172a", marginBottom: "8px" }}>
              Dual NHANES ML Models
            </h3>
            <p style={{ fontSize: "13px", color: "#64748b", margin: 0, lineHeight: 1.5 }}>
              Stratified gradient models trained on 9,000+ CDC survey records to predict diabetes and
              cardiovascular pattern risks with per-class evaluation metrics.
            </p>
          </div>

          {/* Card 2 */}
          <div
            style={{
              background: "#ffffff",
              padding: "24px",
              borderRadius: "12px",
              border: "1px solid #e2e8f0",
              boxShadow: "0 1px 3px rgba(0,0,0,0.03)",
            }}
          >
            <div style={{ fontSize: "28px", marginBottom: "12px" }}>🔍</div>
            <h3 style={{ fontSize: "16px", color: "#0f172a", marginBottom: "8px" }}>
              Real-Time SHAP Attribution
            </h3>
            <p style={{ fontSize: "13px", color: "#64748b", margin: 0, lineHeight: 1.5 }}>
              Transparent explainability providing quantitative Shapley attributions for every biomarker,
              ensuring clinicians see why a risk score is elevated.
            </p>
          </div>

          {/* Card 3 */}
          <div
            style={{
              background: "#ffffff",
              padding: "24px",
              borderRadius: "12px",
              border: "1px solid #e2e8f0",
              boxShadow: "0 1px 3px rgba(0,0,0,0.03)",
            }}
          >
            <div style={{ fontSize: "28px", marginBottom: "12px" }}>☁️</div>
            <h3 style={{ fontSize: "16px", color: "#0f172a", marginBottom: "8px" }}>
              Cloudinary Document Vault
            </h3>
            <p style={{ fontSize: "13px", color: "#64748b", margin: 0, lineHeight: 1.5 }}>
              Encrypted cloud report hosting for real-world laboratory scans and PDFs, paired with automated
              regex OCR biomarker parsing.
            </p>
          </div>

          {/* Card 4 */}
          <div
            style={{
              background: "#ffffff",
              padding: "24px",
              borderRadius: "12px",
              border: "1px solid #e2e8f0",
              boxShadow: "0 1px 3px rgba(0,0,0,0.03)",
            }}
          >
            <div style={{ fontSize: "28px", marginBottom: "12px" }}>📈</div>
            <h3 style={{ fontSize: "16px", color: "#0f172a", marginBottom: "8px" }}>
              Longitudinal Health Trends
            </h3>
            <p style={{ fontSize: "13px", color: "#64748b", margin: 0, lineHeight: 1.5 }}>
              Visual trajectory tracking of glycemic markers, lipid panels, and blood pressure across patient
              visits with clinical summary text exports.
            </p>
          </div>
        </div>
      </div>

      {/* Academic / Defense Disclaimer */}
      <div
        style={{
          background: "#f8fafc",
          border: "1px solid #cbd5e1",
          borderRadius: "10px",
          padding: "18px 22px",
          display: "flex",
          gap: "14px",
          alignItems: "flex-start",
        }}
      >
        <span style={{ fontSize: "20px" }}>🛡️</span>
        <div>
          <div style={{ fontSize: "13px", fontWeight: "700", color: "#334155", marginBottom: "4px" }}>
            ACADEMIC RESEARCH & CLINICAL DECISION SUPPORT NOTICE
          </div>
          <div style={{ fontSize: "12px", color: "#64748b", lineHeight: 1.5 }}>
            HealthSync AI is developed as an academic research prototype utilizing NHANES 2017–2018 population datasets.
            Predictive scores represent survey response patterns and reported clinical history, designed for assistive triage rather than autonomous medical diagnosis.
          </div>
        </div>
      </div>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onAuthSuccess={(user) => {
          setCurrentUser(user);
          if (user.patient_id) navigate(`/dashboard/${user.patient_id}`);
        }}
      />
    </div>
  );
}