import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import SiteLayout from "@/components/site/SiteLayout";
import RouteMeta from "@/components/site/RouteMeta";
import Index from "./pages/Index.tsx";
import Work from "./pages/Work.tsx";
import Project from "./pages/Project.tsx";
import Contributions from "./pages/Contributions.tsx";
import About from "./pages/About.tsx";
import Contact from "./pages/Contact.tsx";
import NotFound from "./pages/NotFound.tsx";

const App = () => (
  <BrowserRouter>
    <RouteMeta />
    <SiteLayout>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/work" element={<Work />} />
        <Route path="/work/:slug" element={<Project />} />
        <Route path="/contributions" element={<Contributions />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </SiteLayout>
    <Analytics />
  </BrowserRouter>
);

export default App;
