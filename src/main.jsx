import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
// import Layout from "./layout/Layout"; -- remove

import { AuthProvider } from "./auth/AuthContext";
// import { PageProvider } from "./layout/PageContext"; -- remove

//add react router
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </AuthProvider>
);
