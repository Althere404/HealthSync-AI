import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

function UploadSection({ onUpload }) {

    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);

    const handleUpload = async () => {

        if (!file) {
            toast.error("Select a PDF");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        try {

            setUploading(true);

            const response = await axios.post(
                "http://127.0.0.1:8000/upload/",
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            toast.success("OCR Complete");

            onUpload(response.data);

        } catch (err) {

            console.error(err);

            toast.error("Upload failed");

        } finally {

            setUploading(false);

        }

    };

    return (

        <div className="upload-card">

            <h2>Upload Report</h2>

            <input
                type="file"
                accept=".pdf"
                onChange={(e) => setFile(e.target.files[0])}
            />

            <button
                className="primary-btn"
                onClick={handleUpload}
            >
                {uploading ? "Uploading..." : "Upload"}
            </button>

        </div>

    );

}

export default UploadSection;