import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import Patients from "./pages/Patients";
import PatientDetails from "./pages/PatientDetails";
import UploadReport from "./pages/UploadReport";
import Prediction from "./pages/Prediction";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="patients" element={<Patients />} />
        <Route path="patients/:id" element={<PatientDetails />} />
        <Route path="upload" element={<UploadReport />} />
        <Route path="prediction" element={<Prediction />} />
        <Route path="dashboard/:id" element={<Dashboard />} />
        
      </Route>
    </Routes>
  );
}

export default App;