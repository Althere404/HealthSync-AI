import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import Patients from "./pages/Patients";
import PatientDetails from "./pages/PatientDetails";
import ReportCloud from "./pages/ReportCloud";
import Prediction from "./pages/Prediction";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="patients" element={<Patients />} />
        <Route path="patients/:id" element={<PatientDetails />} />
        <Route path="reports" element={<ReportCloud />} />
        <Route path="upload" element={<ReportCloud />} />
        <Route path="prediction" element={<Prediction />} />
        <Route path="dashboard/:id" element={<Dashboard />} />
      </Route>
    </Routes>
  );
}

export default App;