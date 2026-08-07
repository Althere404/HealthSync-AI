// import { useState } from "react";

// function ReportTable({ reports }) {

//     const [expanded, setExpanded] = useState(null);

//     if (!reports || reports.length === 0)
//         return <p>No reports uploaded yet.</p>;

//     return (

//         <table className="report-table">

//             <thead>

//                 <tr>
//                     <th>Date</th>
//                     <th>Prediction</th>
//                     <th>Confidence</th>
//                     <th>Details</th>
//                     <th>Report</th>
//                 </tr>

//             </thead>

//             <tbody>

//                 {reports.map((report) => (

//                     <>
//                         <tr key={report.id}>

//                             <td>{report.report_date}</td>

//                             <td>{report.prediction}</td>

//                             <td>{report.confidence}%</td>

//                             <td>

//                                 <button
//                                     onClick={() =>
//                                         setExpanded(
//                                             expanded === report.id
//                                                 ? null
//                                                 : report.id
//                                         )
//                                     }
//                                 >
//                                     {expanded === report.id
//                                         ? "Hide"
//                                         : "View"}
//                                 </button>

//                             </td>
//                             <td>

//     {
//         report.pdf_url
//         ?

//         <a
//             href={report.pdf_url}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="primary-btn"
//             style={{
//                 textDecoration: "none",
//                 padding: "8px 14px",
//                 display: "inline-block",
//             }}
//         >
//             📄 View PDF
//         </a>

//         :

//         <span style={{ color: "#999" }}>
//             N/A
//         </span>
//     }

// </td>

//                         </tr>

//                         {expanded === report.id && (

//                             <tr>

//                                 <td colSpan={5}>

//                                     <div
//                                         style={{
//                                             display: "grid",
//                                             gridTemplateColumns:
//                                                 "repeat(2,1fr)",
//                                             gap: "10px",
//                                         }}
//                                     >

//                                         {Object.entries(
//                                             report.biomarkers
//                                         ).map(([key, value]) => (

//                                             <div key={key}>

//                                                 <strong>{key}</strong>

//                                                 {" : "}

//                                                 {value}

//                                             </div>

//                                         ))}

//                                     </div>

//                                 </td>

//                             </tr>

//                         )}

//                     </>

//                 ))}

//             </tbody>

//         </table>

//     );

// }

// export default ReportTable;

import { useState } from "react";

function ReportTable({ reports, onDelete }) {

    const [expanded, setExpanded] = useState(null);

    if (!reports || reports.length === 0)
        return <p>No reports uploaded yet.</p>;

    return (

        <table className="report-table">

            <thead>

                <tr>
                    <th>Date</th>
                    <th>Prediction</th>
                    <th>Confidence</th>
                    <th>Details</th>
                    <th>PDF</th>
                    <th>Delete</th>
                </tr>

            </thead>

            <tbody>

                {reports.map((report) => (

                    <>
                        <tr key={report.id}>

                            <td>{report.report_date}</td>

                            <td>{report.prediction}</td>

                            <td>{report.confidence}%</td>

                            <td>

                                <button
                                    className="primary-btn"
                                    onClick={() =>
                                        setExpanded(
                                            expanded === report.id
                                                ? null
                                                : report.id
                                        )
                                    }
                                >
                                    {expanded === report.id
                                        ? "Hide"
                                        : "View"}
                                </button>

                            </td>

                            <td>

                                {
                                    report.pdf_url
                                        ?

                                        // <a
                                        //     href={report.pdf_url}
                                        //     target="_blank"
                                        //     rel="noopener noreferrer"
                                        //     className="primary-btn"
                                        //     style={{
                                        //         textDecoration: "none",
                                        //         display: "inline-block"
                                        //     }}
                                        // >
                                        //     📄 View
                                        // </a>
                                        <button
    className="primary-btn"
    onClick={() => {
        window.open(report.pdf_url, "_blank");
    }}
>
    ⬇ Download PDF
</button>

                                        :

                                        <span>N/A</span>
                                }

                            </td>

                            <td>

                                <button
                                    style={{
                                        background: "#dc2626",
                                        color: "white",
                                        border: "none",
                                        padding: "8px 14px",
                                        borderRadius: "6px",
                                        cursor: "pointer"
                                    }}
                                    onClick={() => {

                                        if (
                                            window.confirm(
                                                "Delete this report?"
                                            )
                                        ) {
                                            onDelete(report.id);
                                        }

                                    }}
                                >
                                    🗑 Delete
                                </button>

                            </td>

                        </tr>

                        {

                            expanded === report.id &&

                            <tr>

                                <td colSpan={6}>

                                    <div
                                        style={{
                                            display: "grid",
                                            gridTemplateColumns:
                                                "repeat(2,1fr)",
                                            gap: "10px",
                                            marginTop: "10px"
                                        }}
                                    >

                                        {
                                            Object.entries(
                                                report.biomarkers
                                            ).map(([key, value]) => (

                                                <div key={key}>

                                                    <strong>{key}</strong>

                                                    {" : "}

                                                    {value}

                                                </div>

                                            ))
                                        }

                                    </div>

                                </td>

                            </tr>

                        }

                    </>

                ))}

            </tbody>

        </table>

    );

}

export default ReportTable;