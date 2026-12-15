import { Outlet } from "react-router-dom";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";

export default function MainLayout() {
  return (
    <div className="app-layout">
      <a href="#main-content" className="sr-only">
        Saltar al contenido principal
      </a>
      <Navbar />
      <main id="main-content" className="page-content page-shell">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
