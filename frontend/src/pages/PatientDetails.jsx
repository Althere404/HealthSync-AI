/* eslint-disable react-hooks/immutability */
// import { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";

// import Loading from "../components/common/Loading";
// import PatientInfo from "../components/patient/PatientInfo";
// import ReportTable from "../components/patient/ReportTable";
// import UploadSection from "../components/prediction/UploadSection";
// import BiomarkerEditor from "../components/prediction/BiomarkerEditor";
// import PredictionCard from "../components/prediction/PredictionCard";
// import { predictPatient } from "../api/api";
// import {
//     getPatient,
//     getPatientHistory,
//     savePatientReport,
//     deleteReport,
// } from "../api/api";

// function PatientDetails() {
//     const { id } = useParams();
//     const navigate = useNavigate();

//     const [patient, setPatient] = useState(null);
//     const [reports, setReports] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [ocrData, setOcrData] = useState(null);
//     const [prediction, setPrediction] = useState(null);
//     const [pdfUrl, setPdfUrl] = useState(null);

//     const [predicting, setPredicting] = useState(false);
//     const [saving, setSaving] = useState(false);

//     const [biomarkers, setBiomarkers] = useState(null);
//     useEffect(() => {
//         loadPatient();
//     }, [id]);

//     async function handlePrediction() {
//         try {
//             setPredicting(true);

//             const response = await predictPatient(patient.id, biomarkers);

//             setPrediction(response.data);
//         } catch (err) {
//             console.error(err);
//         } finally {
//             setPredicting(false);
//         }
//     }
//     async function handleSaveReport() {
//         try {
//             setSaving(true);

//             const today = new Date().toISOString().split("T")[0];

//             await savePatientReport(patient.id, {
//                 report_date: today,
//                 biomarkers: biomarkers,
//                 pdf_url: pdfUrl,
//             });

//             await loadPatient();

//             alert("Report Saved Successfully");

//             setPrediction(null);
//             setBiomarkers(null);
//             setOcrData(null);
//             setPdfUrl(null);
//         } catch (err) {
//             console.error(err);
//             alert("Failed to save report");
//         } finally {
//             setSaving(false);
//         }
//     }
//     async function handleDeleteReport(reportId) {
//         try {
//             await deleteReport(reportId);

//             alert("Report deleted successfully");

//             await loadPatient();
//         } catch (err) {
//             console.error(err);

//             alert("Failed to delete report");
//         }
//     }
//     async function loadPatient() {
//         try {
//             const patientRes = await getPatient(id);

//             const historyRes = await getPatientHistory(id);

//             setPatient(patientRes.data);

//             setReports(historyRes.data);
//         } catch (err) {
//             console.error(err);
//         } finally {
//             setLoading(false);
//         }
//     }

//     if (loading) return <Loading />;

//     return (
//         <div className="patient-page">
//             {/* Top Section */}
//             <div
//                 style={{
//                     display: "flex",
//                     gap: "25px",
//                     alignItems: "flex-start",
//                     marginBottom: "30px",
//                     flexWrap: "wrap",
//                 }}
//             >
//                 <PatientInfo patient={patient} />

//                 <div
//                     style={{
//                         display: "flex",
//                         flexDirection: "column",
//                         gap: "15px",
//                         minWidth: "340px",
//                     }}
//                 >
//                     <button
//                         className="primary-btn"
//                         onClick={() => navigate(`/dashboard/${id}`)}
//                     >
//                         📊 Open Health Dashboard
//                     </button>

//                     <UploadSection 
//                         onUpload={(data) => {
//                             setOcrData(data);
//                             setBiomarkers(data.biomarkers);
//                             setPdfUrl(data.pdf_url);
//                         }}
//                     />
//                 </div>
//             </div>

//             {/* Biomarker Editor */}
//             <BiomarkerEditor
//                 biomarkers={biomarkers}
//                 setBiomarkers={setBiomarkers}
//             />

//             {biomarkers && (
//                 <button className="primary-btn" onClick={handlePrediction}>
//                     {predicting ? "Predicting..." : "Predict Disease"}
//                 </button>
//             )}

//             <PredictionCard prediction={prediction} />

//             {prediction && (
//                 <button
//                     className="primary-btn"
//                     onClick={handleSaveReport}
//                     disabled={saving}
//                     style={{ marginTop: "20px" }}
//                 >
//                     {saving ? "Saving..." : "Save Report"}
//                 </button>
//             )}

//             <h2
//                 style={{
//                     marginTop: "40px",
//                     marginBottom: "20px",
//                 }}
//             >
//                 Report History
//             </h2>

//             <ReportTable reports={reports} onDelete={handleDeleteReport} />
//         </div>
//     );
// }

// export default PatientDetails;

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import Loading from "../components/common/Loading";
import PatientInfo from "../components/patient/PatientInfo";
import ReportTable from "../components/patient/ReportTable";
import UploadSection from "../components/prediction/UploadSection";
import BiomarkerEditor from "../components/prediction/BiomarkerEditor";
import PredictionCard from "../components/prediction/PredictionCard";
import {
    predictPatient,
    getPatient,
    getPatientHistory,
    savePatientReport,
    deleteReport,
} from "../api/api";

function PatientDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [patient, setPatient] = useState(null);
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [prediction, setPrediction] = useState(null);
    const [pdfUrl, setPdfUrl] = useState(null);

    const [predicting, setPredicting] = useState(false);
    const [saving, setSaving] = useState(false);
    const [feedback, setFeedback] = useState(null);

    // Initialize with standard empty baseline rather than null
    const [biomarkers, setBiomarkers] = useState({});

    useEffect(() => {
        loadPatient();
    }, [id]);

    async function loadPatient() {
        try {
            const patientRes = await getPatient(id);
            const historyRes = await getPatientHistory(id);

            setPatient(patientRes.data);
            const reportList = historyRes.data || [];
            setReports(reportList);

            // Auto-populate biomarkers from the most recent report if available
            if (reportList.length > 0) {
                const latest = reportList[0];
                if (latest && latest.biomarkers && Object.keys(latest.biomarkers).length > 0) {
                    setBiomarkers(latest.biomarkers);
                }
            }
        } catch (err) {
            console.error("Error loading patient data:", err);
            setFeedback({ type: "error", message: "Failed to load patient records." });
        } finally {
            setLoading(false);
        }
    }

    async function handlePrediction() {
        if (!biomarkers || Object.keys(biomarkers).length === 0) {
            setFeedback({ type: "error", message: "Please enter at least one biomarker to run the assessment." });
            return;
        }

        try {
            setPredicting(true);
            setFeedback(null);
            const response = await predictPatient(patient.id, biomarkers);
            setPrediction(response.data);
        } catch (err) {
            console.error("Prediction error:", err);
            setFeedback({ type: "error", message: "Prediction failed. Check backend connectivity." });
        } finally {
            setPredicting(false);
        }
    }

    async function handleSaveReport() {
        try {
            setSaving(true);
            setFeedback(null);
            const today = new Date().toISOString().split("T")[0];

            await savePatientReport(patient.id, {
                report_date: today,
                biomarkers: biomarkers,
                pdf_url: pdfUrl,
            });

            // Refresh report history without clearing current view
            const historyRes = await getPatientHistory(id);
            setReports(historyRes.data || []);

            setFeedback({ type: "success", message: "Report successfully saved to history." });
        } catch (err) {
            console.error("Save report error:", err);
            setFeedback({ type: "error", message: "Failed to save report. Please check server logs." });
        } finally {
            setSaving(false);
        }
    }

    async function handleDeleteReport(reportId) {
        try {
            await deleteReport(reportId);
            setFeedback({ type: "success", message: "Report deleted successfully." });
            const historyRes = await getPatientHistory(id);
            setReports(historyRes.data || []);
        } catch (err) {
            console.error("Delete report error:", err);
            setFeedback({ type: "error", message: "Failed to delete report." });
        }
    }

    // Load any selected historical report into the editor
    function handleSelectReport(selectedReport) {
        if (!selectedReport) return;
        if (selectedReport.biomarkers) {
            setBiomarkers(selectedReport.biomarkers);
        }
        if (selectedReport.pdf_url) {
            setPdfUrl(selectedReport.pdf_url);
        }
        setFeedback({
            type: "info",
            message: `Loaded report from ${selectedReport.report_date}. You can edit values and re-run predictions.`,
        });
        window.scrollTo({ top: 200, behavior: "smooth" });
    }

    if (loading) return <Loading />;

    return (
        <div className="patient-page" style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px" }}>
            {/* Top Section */}
            <div
                style={{
                    display: "flex",
                    gap: "25px",
                    alignItems: "flex-start",
                    marginBottom: "24px",
                    flexWrap: "wrap",
                }}
            >
                <PatientInfo patient={patient} />

                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "15px",
                        minWidth: "340px",
                        flex: 1,
                    }}
                >
                    <button
                        className="primary-btn"
                        onClick={() => navigate(`/dashboard/${id}`)}
                        style={{
                            padding: "10px 16px",
                            backgroundColor: "#0284c7",
                            color: "#fff",
                            border: "none",
                            borderRadius: "6px",
                            cursor: "pointer",
                            fontWeight: "600",
                        }}
                    >
                        📊 Open Health Dashboard
                    </button>

                    <UploadSection
                        onUpload={(data) => {
                            if (data && data.biomarkers) {
                                setBiomarkers(data.biomarkers);
                            }
                            if (data && data.pdf_url) {
                                setPdfUrl(data.pdf_url);
                            }
                            setFeedback({ type: "success", message: "OCR extraction complete. Review fields below." });
                        }}
                    />
                </div>
            </div>

            {/* Status & Feedback Banner */}
            {feedback && (
                <div
                    style={{
                        padding: "10px 16px",
                        borderRadius: "6px",
                        marginBottom: "16px",
                        fontSize: "14px",
                        fontWeight: "500",
                        backgroundColor:
                            feedback.type === "success"
                                ? "#ecfdf5"
                                : feedback.type === "error"
                                ? "#fef2f2"
                                : "#eff6ff",
                        color:
                            feedback.type === "success"
                                ? "#065f46"
                                : feedback.type === "error"
                                ? "#991b1b"
                                : "#1e40af",
                        border: `1px solid ${
                            feedback.type === "success"
                                ? "#a7f3d0"
                                : feedback.type === "error"
                                ? "#fecaca"
                                : "#bfdbfe"
                        }`,
                    }}
                >
                    {feedback.message}
                </div>
            )}

            {/* Biomarker Editor */}
            <BiomarkerEditor
                biomarkers={biomarkers}
                setBiomarkers={setBiomarkers}
            />

            {/* Action Buttons */}
            <div style={{ marginTop: "16px", display: "flex", gap: "12px", alignItems: "center" }}>
                <button
                    className="primary-btn"
                    onClick={handlePrediction}
                    disabled={predicting}
                    style={{
                        padding: "10px 20px",
                        backgroundColor: predicting ? "#94a3b8" : "#0f766e",
                        color: "#fff",
                        border: "none",
                        borderRadius: "6px",
                        cursor: predicting ? "not-allowed" : "pointer",
                        fontWeight: "600",
                        fontSize: "14px",
                    }}
                >
                    {predicting ? "Running Assessment..." : "Run ML Assessment"}
                </button>

                {prediction && (
                    <button
                        className="primary-btn"
                        onClick={handleSaveReport}
                        disabled={saving}
                        style={{
                            padding: "10px 20px",
                            backgroundColor: saving ? "#94a3b8" : "#2563eb",
                            color: "#fff",
                            border: "none",
                            borderRadius: "6px",
                            cursor: saving ? "not-allowed" : "pointer",
                            fontWeight: "600",
                            fontSize: "14px",
                        }}
                    >
                        {saving ? "Saving..." : "Save Report"}
                    </button>
                )}
            </div>

            {/* Machine Learning Assessment & SHAP Visualizer */}
            <PredictionCard prediction={prediction} />

            {/* Report History */}
            <h2 style={{ marginTop: "40px", marginBottom: "16px", color: "#0f172a" }}>
                Report History
            </h2>

            <ReportTable
                reports={reports}
                onDelete={handleDeleteReport}
                onView={handleSelectReport}
                onSelect={handleSelectReport}
            />
        </div>
    );
}

export default PatientDetails;