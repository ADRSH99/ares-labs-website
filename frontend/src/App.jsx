import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Team from "./pages/Team";
import Alumni from "./pages/Alumni";
import Gallery from "./pages/Gallery";
import Endeavours from "./pages/Endeavours";
import Sponsors from "./pages/Sponsors";
import Brochure from "./pages/Brochure";
import Recruit from "./pages/Recruit";
import Cms from "./pages/Cms";

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/team" element={<Team />} />
          <Route path="/alumni" element={<Alumni />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/endeavours" element={<Endeavours />} />
          <Route path="/sponsors" element={<Sponsors />} />
          <Route path="/brochure" element={<Brochure />} />
          <Route path="/recs" element={<Recruit />} />
          <Route path="/cms" element={<Cms />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

