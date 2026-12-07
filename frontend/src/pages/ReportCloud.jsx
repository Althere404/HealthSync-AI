/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { getPatientHistory, deleteReport, getStoredUser, savePatientReport } from "../api/api";
import Loading from "../components/common/Loading";

export default function ReportCloud() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    const user = getStoredUser();
    setCurrentUser(user);
    if (user?.patient_id) {
      loadReports(user.patient_id);
    } else {
      // Fallback: load patient 1 records if unauthenticated demo
      loadReports(1);
    }
  }, []);

  async function loadReports(patientId) {
    setLoading(true);
    try {
      const res = await getPatientHistory(patientId);
      const data = res.data || [];
      // Sort newest first by date and ID
      data.sort((a, b) => {
        const dateA = new Date(a.report_date || 0);
        const dateB = new Date(b.report_date || 0);
        return dateB - dateA || (b.id || 0) - (a.id || 0);
      });
      setReports(data);
    } catch (err) {
      console.error("Failed to load cloud reports:", err);
      setFeedback({ type: "error", message: "Failed to fetch cloud records." });
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(reportId) {
    if (!window.confirm("Are you sure you want to delete this cloud report?")) return;

    try {
      await deleteReport(reportId);
      setFeedback({ type: "success", message: "Report deleted successfully from cloud records." });
      const targetId = currentUser?.patient_id || 1;
      await loadReports(targetId);
    } catch (err) {
      console.error("Failed to delete report:", err);
      setFeedback({ type: "error", message: "Failed to delete report." });
    }
  }

  async function handleFileUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    const targetPatientId = currentUser?.patient_id || 1;
    setUploading(true);
    setFeedback(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      // 1. Upload to FastAPI endpoint -> Cloudinary
      const res = await axios.post("http://127.0.0.1:8000/upload/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const { pdf_url, biomarkers } = res.data;
      const today = new Date().toISOString().split("T")[0];

      // 2. Persist to patient report records
      await savePatientReport(targetPatientId, {
        report_date: today,
        biomarkers: biomarkers || {},
        pdf_url: pdf_url || null,
      });

      setFeedback({ type: "success", message: `File uploaded to Cloudinary: ${file.name}` });
      await loadReports(targetPatientId);
    } catch (err) {
      console.error("Cloud upload error:", err);
      setFeedback({
        type: "error",
        message: err.response?.data?.detail || "Cloud upload failed. Please verify the file format.",
      });
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  if (loading) return <Loading />;

  return (
    <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "28px 16px" }}>
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: "24px",
          flexWrap: "wrap",
          gap: "16px",
        }}
      >
        <div>
          <h1 style={{ fontSize: "24px", color: "#0f172a", margin: "0 0 6px 0", fontWeight: "700" }}>
            ☁️ Report Cloud Storage
          </h1>
          <p style={{ margin: 0, color: "#64748b", fontSize: "14px" }}>
            Secure cloud-hosted laboratory scans, diagnostic PDFs, and clinical biomarker records.
          </p>
        </div>

        {/* Quick Upload Button */}
        <label
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            backgroundColor: uploading ? "#94a3b8" : "#0f766e",
            color: "#ffffff",
            padding: "10px 18px",
            borderRadius: "6px",
            fontSize: "14px",
            fontWeight: "600",
            cursor: uploading ? "not-allowed" : "pointer",
            boxShadow: "0 2px 4px rgba(0,0,0,0.06)",
          }}
        >
          <span>{uploading ? "Uploading to Cloud..." : "📤 Upload to Cloud"}</span>
          <input
            type="file"
            accept=".pdf,.png,.jpg,.jpeg"
            onChange={handleFileUpload}
            disabled={uploading}
            style={{ display: "none" }}
          />
        </label>
      </div>

      {/* Feedback Banner */}
      {feedback && (
        <div
          style={{
            padding: "12px 16px",
            borderRadius: "6px",
            marginBottom: "20px",
            fontSize: "14px",
            fontWeight: "500",
            backgroundColor: feedback.type === "success" ? "#ecfdf5" : "#fef2f2",
            color: feedback.type === "success" ? "#065f46" : "#991b1b",
            border: `1px solid ${feedback.type === "success" ? "#a7f3d0" : "#fecaca"}`,
          }}
        >
          {feedback.message}
        </div>
      )}

      {/* Reports Count & Storage Status Bar */}
      <div
        style={{
          display: "flex",
          gap: "16px",
          marginBottom: "24px",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            flex: 1,
            minWidth: "200px",
            background: "#ffffff",
            padding: "16px 20px",
            borderRadius: "8px",
            border: "1px solid #e2e8f0",
          }}
        >
          <div style={{ fontSize: "12px", color: "#64748b", fontWeight: "600" }}>TOTAL STORED REPORTS</div>
          <div style={{ fontSize: "22px", color: "#0f172a", fontWeight: "700", marginTop: "4px" }}>
            {reports.length}
          </div>
        </div>

        <div
          style={{
            flex: 1,
            minWidth: "200px",
            background: "#ffffff",
            padding: "16px 20px",
            borderRadius: "8px",
            border: "1px solid #e2e8f0",
          }}
        >
          <div style={{ fontSize: "12px", color: "#64748b", fontWeight: "600" }}>CLOUD STORAGE PROVIDER</div>
          <div style={{ fontSize: "14px", color: "#0f766e", fontWeight: "700", marginTop: "8px" }}>
            Cloudinary CDN (Encrypted HTTPS)
          </div>
        </div>

        <div
          style={{
            flex: 1,
            minWidth: "200px",
            background: "#ffffff",
            padding: "16px 20px",
            borderRadius: "8px",
            border: "1px solid #e2e8f0",
          }}
        >
          <div style={{ fontSize: "12px", color: "#64748b", fontWeight: "600" }}>SORT ORDER</div>
          <div style={{ fontSize: "14px", color: "#334155", fontWeight: "600", marginTop: "8px" }}>
            Newest First ↓
          </div>
        </div>
      </div>

      {/* Cloud Reports List */}
      {reports.length === 0 ? (
        <div
          style={{
            background: "#ffffff",
            padding: "48px 24px",
            borderRadius: "10px",
            border: "2px dashed #cbd5e1",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: "40px", marginBottom: "12px" }}>📂</div>
          <h3 style={{ margin: "0 0 6px 0", color: "#334155", fontSize: "16px" }}>No Cloud Reports Found</h3>
          <p style={{ margin: "0 0 16px 0", color: "#64748b", fontSize: "14px" }}>
            Upload a laboratory report (PDF or PNG/JPG) above to store it securely in your cloud vault.
          </p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {reports.map((report) => {
            const hasCloudUrl = Boolean(report.pdf_url);
            const isCloudinary = hasCloudUrl && report.pdf_url.includes("cloudinary");
            const biomarkerCount = report.biomarkers ? Object.keys(report.biomarkers).length : 0;

            return (
              <div
                key={report.id}
                style={{
                  background: "#ffffff",
                  padding: "16px 20px",
                  borderRadius: "10px",
                  border: "1px solid #e2e8f0",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "14px",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.03)",
                }}
              >
                {/* Left: Document Info */}
                <div style={{ display: "flex", alignItems: "center", gap: "14px", minWidth: "260px" }}>
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "8px",
                      background: hasCloudUrl ? "#e0f2fe" : "#f1f5f9",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "20px",
                      color: "#0284c7",
                      flexShrink: 0,
                    }}
                  >
                    {hasCloudUrl ? "📄" : "📋"}
                  </div>

                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span style={{ fontSize: "15px", fontWeight: "700", color: "#0f172a" }}>
                        Report #{report.id}
                      </span>
                      <span
                        style={{
                          fontSize: "11px",
                          fontWeight: "600",
                          padding: "2px 8px",
                          borderRadius: "12px",
                          backgroundColor: isCloudinary ? "#ecfdf5" : "#f1f5f9",
                          color: isCloudinary ? "#065f46" : "#475569",
                          border: `1px solid ${isCloudinary ? "#a7f3d0" : "#cbd5e1"}`,
                        }}
                      >
                        {isCloudinary ? "☁️ Cloudinary" : hasCloudUrl ? "Hosted" : "Data Record"}
                      </span>
                    </div>

                    <div style={{ fontSize: "12px", color: "#64748b", marginTop: "3px" }}>
                      📅 Date: <strong style={{ color: "#334155" }}>{report.report_date}</strong>
                      {" • "}
                      🔬 Biomarkers: <strong>{biomarkerCount} recorded</strong>
                      {report.prediction && (
                        <span>
                          {" • "}
                          Outcome: <strong>{report.prediction.replace(/;/g, " • ")}</strong>
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right: Actions */}
                <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                  {hasCloudUrl ? (
                    <>
                      <button
                        onClick={() => window.open(report.pdf_url, "_blank")}
                        style={{
                          padding: "7px 14px",
                          backgroundColor: "#0284c7",
                          color: "#ffffff",
                          border: "none",
                          borderRadius: "6px",
                          fontSize: "13px",
                          fontWeight: "600",
                          cursor: "pointer",
                        }}
                      >
                        👁️ View / Open
                      </button>

                      <a
                        href={report.pdf_url}
                        target="_blank"
                        rel="noreferrer"
                        download
                        style={{
                          padding: "7px 14px",
                          backgroundColor: "#f8fafc",
                          color: "#334155",
                          border: "1px solid #cbd5e1",
                          borderRadius: "6px",
                          fontSize: "13px",
                          fontWeight: "600",
                          textDecoration: "none",
                          display: "inline-block",
                        }}
                      >
                        📥 Download
                      </a>
                    </>
                  ) : (
                    <button
                      onClick={() =>
                        navigate(`/patients/${currentUser?.patient_id || 1}`)
                      }
                      style={{
                        padding: "7px 14px",
                        backgroundColor: "#f1f5f9",
                        color: "#475569",
                        border: "1px solid #cbd5e1",
                        borderRadius: "6px",
                        fontSize: "13px",
                        fontWeight: "600",
                        cursor: "pointer",
                      }}
                    >
                      📊 View Values
                    </button>
                  )}

                  <button
                    onClick={() => handleDelete(report.id)}
                    style={{
                      padding: "7px 12px",
                      backgroundColor: "#fff",
                      color: "#dc2626",
                      border: "1px solid #fecaca",
                      borderRadius: "6px",
                      fontSize: "13px",
                      fontWeight: "600",
                      cursor: "pointer",
                    }}
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}