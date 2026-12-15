import { Outlet } from "react-router-dom";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";

export default function MainLayout() {
  return (
    <div className="app-layout">
      <Navbar />
      <main className="page-content page-shell">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
