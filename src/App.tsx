import { Routes, Route, useLocation } from "react-router-dom";
import { Suspense, lazy, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AmbientBackground from "@/components/AmbientBackground";

const LandingPage = lazy(() => import("@/pages/LandingPage"));
const ResearchPage = lazy(() => import("@/pages/ResearchPage"));
const CompanyReportPage = lazy(() => import("@/pages/CompanyReportPage"));
const MethodologyPage = lazy(() => import("@/pages/MethodologyPage"));
const AboutPage = lazy(() => import("@/pages/AboutPage"));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <div className="relative min-h-screen bg-[#070615] text-[#F1F3FB] font-sans antialiased selection:bg-purple-600 selection:text-white">
      <AmbientBackground />
      <div className="grain" aria-hidden="true" />
      <ScrollToTop />
      <Navbar />
      <main className="relative z-10">
        <Suspense fallback={<div className="min-h-screen bg-[#070615]" />}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/research" element={<ResearchPage />} />
            <Route path="/company/:slug" element={<CompanyReportPage />} />
            <Route path="/methodology" element={<MethodologyPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default App;
