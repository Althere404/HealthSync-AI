import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import Loading from "../components/common/Loading";
import PatientInfo from "../components/patient/PatientInfo";
import ReportTable from "../components/patient/ReportTable";
import UploadSection from "../components/prediction/UploadSection";
import BiomarkerEditor from "../components/prediction/BiomarkerEditor";
import PredictionCard from "../components/prediction/PredictionCard";
import { predictPatient } from "../api/api";
import {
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
    const [ocrData, setOcrData] = useState(null);
    const [prediction, setPrediction] = useState(null);
    const [pdfUrl, setPdfUrl] = useState(null);

    const [predicting, setPredicting] = useState(false);
    const [saving, setSaving] = useState(false);

    const [biomarkers, setBiomarkers] = useState(null);
    useEffect(() => {
        loadPatient();
    }, [id]);

    async function handlePrediction() {
        try {
            setPredicting(true);

            const response = await predictPatient(patient.id, biomarkers);

            setPrediction(response.data);
        } catch (err) {
            console.error(err);
        } finally {
            setPredicting(false);
        }
    }
    async function handleSaveReport() {
        try {
            setSaving(true);

            const today = new Date().toISOString().split("T")[0];

            await savePatientReport(patient.id, {
                report_date: today,
                biomarkers: biomarkers,
                pdf_url: pdfUrl,
            });

            await loadPatient();

            alert("Report Saved Successfully");

            setPrediction(null);
            setBiomarkers(null);
            setOcrData(null);
            setPdfUrl(null);
        } catch (err) {
            console.error(err);
            alert("Failed to save report");
        } finally {
            setSaving(false);
        }
    }
    async function handleDeleteReport(reportId) {
        try {
            await deleteReport(reportId);

            alert("Report deleted successfully");

            await loadPatient();
        } catch (err) {
            console.error(err);

            alert("Failed to delete report");
        }
    }
    async function loadPatient() {
        try {
            const patientRes = await getPatient(id);

            const historyRes = await getPatientHistory(id);

            setPatient(patientRes.data);

            setReports(historyRes.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    if (loading) return <Loading />;

    return (
        <div className="patient-page">
            {/* Top Section */}
            <div
                style={{
                    display: "flex",
                    gap: "25px",
                    alignItems: "flex-start",
                    marginBottom: "30px",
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
                    }}
                >
                    <button
                        className="primary-btn"
                        onClick={() => navigate(`/dashboard/${id}`)}
                    >
                        📊 Open Health Dashboard
                    </button>

                    <UploadSection 
                        onUpload={(data) => {
                            setOcrData(data);
                            setBiomarkers(data.biomarkers);
                            setPdfUrl(data.pdf_url);
                        }}
                    />
                </div>
            </div>

            {/* Biomarker Editor */}
            <BiomarkerEditor
                biomarkers={biomarkers}
                setBiomarkers={setBiomarkers}
            />

            {biomarkers && (
                <button className="primary-btn" onClick={handlePrediction}>
                    {predicting ? "Predicting..." : "Predict Disease"}
                </button>
            )}

            <PredictionCard prediction={prediction} />

            {prediction && (
                <button
                    className="primary-btn"
                    onClick={handleSaveReport}
                    disabled={saving}
                    style={{ marginTop: "20px" }}
                >
                    {saving ? "Saving..." : "Save Report"}
                </button>
            )}

            <h2
                style={{
                    marginTop: "40px",
                    marginBottom: "20px",
                }}
            >
                Report History
            </h2>

            <ReportTable reports={reports} onDelete={handleDeleteReport} />
        </div>
    );
}

export default PatientDetails;
