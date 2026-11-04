import { Routes, Route } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout.jsx";
import Home from "../pages/Home/Home.jsx";
import Work from "../pages/Work/Work.jsx";
import CaseStudy from "../pages/CaseStudy/CaseStudy.jsx";
import NotFound from "../pages/NotFound/NotFound.jsx";

// Sitemap: /  ·  /work  ·  /work/:slug  ·  404
export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<Work />} />
        <Route path="/work/:slug" element={<CaseStudy />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
