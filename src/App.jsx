import { Routes, Route, Navigate } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import Pricing from "./pages/Pricing";
import AboutUs from "./pages/AboutUs";
import AiGardenVision from "./pages/AiGardenVision";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import BlogDetail from "./pages/BlogDetail";
import TermsAndConditions from "./pages/TermandCondition";
import PrivacyPolicy from "./pages/privacyPolicy";
import BlogEditor from "./pages/BlogEditor";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import BlogList from "./pages/BlogList";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Home />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/ai-landscape-design" element={<AiGardenVision />} />
        <Route path="/ai-garden-vision" element={<Navigate to="/ai-landscape-design" replace />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogDetail />} />
        <Route path='/terms-and-conditions' element={<TermsAndConditions />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/blog-list" element={<ProtectedRoute><BlogList /></ProtectedRoute>} />
        <Route path="/blog-editor" element={<ProtectedRoute><BlogEditor /></ProtectedRoute>} />
        <Route path="/blog-editor/:slug" element={<ProtectedRoute><BlogEditor /></ProtectedRoute>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
