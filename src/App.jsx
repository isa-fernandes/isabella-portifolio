import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import HomePage from "./pages/HomePage.jsx";
import ExperienciaPage from "./pages/ExperienciaPage.jsx";
import ProjectsPage from "./pages/ProjectsPage.jsx";

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }

    const target = document.getElementById(hash.slice(1));
    if (!target) return;

    const navbarHeight =
      document.querySelector(".navbar")?.getBoundingClientRect().height ?? 0;
    const targetTop =
      window.scrollY + target.getBoundingClientRect().top - navbarHeight - 16;

    window.scrollTo({ top: Math.max(targetTop, 0), behavior: "auto" });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <Navbar />
      <main className="page">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projetos" element={<ProjectsPage />} />
          <Route path="/experiencia" element={<ExperienciaPage />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
