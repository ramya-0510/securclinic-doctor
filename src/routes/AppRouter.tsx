// src/routes/AppRouter.tsx
// Standalone DOCTOR app — this repo only ever serves the doctor role.

import { Routes, Route, Navigate } from "react-router-dom";

// ─── Auth pages ───────────────────────────────────────────────────────────────
import LoginProduct from "../auth/pages/LoginProduct";
import LoginPassword from "../auth/pages/LoginPassword";
import OTPVerify from "../auth/pages/OTPVerify";
import Signup from "../auth/pages/Signup";

// ─── Doctor ───────────────────────────────────────────────────────────────────
import DoctorLayout from "../doctor/DoctorLayout";
import DoctorDashboardPage from "../doctor/dashboard/pages/DashboardPage";
import DoctorAppointmentsPage from "../doctor/appointments/pages/AppointmentsPage";
import DoctorConsultationPage from "../doctor/consultation/pages/ConsultationPage";
import DoctorPrescriptionPage from "../doctor/prescription/pages/PrescriptionsPage";
import DoctorSettingsPage from "../doctor/settings/pages/SettingsPage";

interface AppRouterProps {
  onLogoutClick: () => void;
}

export default function AppRouter({ onLogoutClick }: AppRouterProps) {
  return (
    <Routes>

      {/* Default → go to login */}
      <Route path="/" element={<Navigate to="/auth/login" replace />} />

      {/* ── Auth ─────────────────────────────────────────────────────────── */}
      <Route path="/auth/login"    element={<LoginProduct />} />
      <Route path="/auth/password" element={<LoginPassword />} />
      <Route path="/auth/otp"      element={<OTPVerify />} />
      <Route path="/auth/signup"   element={<Signup />} />

      {/* ── Doctor (root-level — this repo IS the doctor app) ───────────── */}
      <Route path="/" element={<DoctorLayout />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard"    element={<DoctorDashboardPage onLogoutClick={onLogoutClick} />} />
        <Route path="appointments" element={<DoctorAppointmentsPage onLogoutClick={onLogoutClick} />} />
        <Route path="consultation" element={<DoctorConsultationPage onLogoutClick={onLogoutClick} />} />
        <Route path="prescription" element={<DoctorPrescriptionPage onLogoutClick={onLogoutClick} />} />
        <Route path="settings"     element={<DoctorSettingsPage onLogoutClick={onLogoutClick} />} />
      </Route>

      {/* 404 → back to login */}
      <Route path="*" element={<Navigate to="/auth/login" replace />} />

    </Routes>
  );
}