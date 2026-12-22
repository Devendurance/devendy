import { Route, Routes } from "react-router-dom";
import SiteLayout from "@/components/site/SiteLayout";
import RouteMeta from "@/components/site/RouteMeta";
import Index from "./pages/Index.tsx";
import Work from "./pages/Work.tsx";
import Project from "./pages/Project.tsx";
import Contributions from "./pages/Contributions.tsx";
import About from "./pages/About.tsx";
import Contact from "./pages/Contact.tsx";
import NotFound from "./pages/NotFound.tsx";

export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Index />} />
    <Route path="/work" element={<Work />} />
    <Route path="/work/:slug" element={<Project />} />
    <Route path="/contributions" element={<Contributions />} />
    <Route path="/about" element={<About />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
);

export const AppShell = () => (
  <>
    <RouteMeta />
    <SiteLayout>
      <AppRoutes />
    </SiteLayout>
  </>
);
