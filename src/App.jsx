// src/App.jsx
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./layout/Layout";

// Pages
import ActivitiesPage from "./activities/ActivitiesPage";
import ActivityDetailPage from "./activities/ActivityDetailPage";
import Register from "./auth/Register";
import Login from "./auth/Login";
import RoutinesPage from "./routines/RoutinesPage";
import RoutineDetailPage from "./routines/RoutineDetailPage";

function Error404() {
  return <h2>404 — Page Not Found</h2>;
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Index (root) */}
        <Route index element={<ActivitiesPage />} />
        {/* Also handle explicit "/" */}
        <Route path="/" element={<Navigate to="/activities" replace />} />

        {/* Activities */}
        <Route path="activities" element={<ActivitiesPage />} />
        <Route path="activities/:id" element={<ActivityDetailPage />} />

        {/* Routines */}
        <Route path="routines">
          <Route index element={<RoutinesPage />} />
          <Route path=":id" element={<RoutineDetailPage />} />
        </Route>

        {/* Auth */}
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />

        {/* 404 fallback */}
        <Route path="*" element={<Error404 />} />
      </Route>
    </Routes>
  );
}
