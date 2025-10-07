import { Outlet } from "react-router-dom";
import Navbar from "./Navbar"; // path is "./Navbar" if both files are in /layout

export default function Layout() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
    </>
  );
}
