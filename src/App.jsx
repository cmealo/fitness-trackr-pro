import { Routes, Route } from "react-router-dom";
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
      {/* Layout route wraps everything (Navbar + Outlet) */}
      <Route element={<Layout />}>
        {/* Default page (you can replace with a real Home component later) */}
        <Route index element={<ActivitiesPage />} />

        {/* Activities */}
        <Route path="activities" element={<ActivitiesPage />} />
        <Route path="activities/:id" element={<ActivityDetailPage />} />

        {/* Routines (Part 2) */}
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
