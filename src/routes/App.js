import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Home from "../containers/Home";
import Fotografia from "../containers/Fotografia";
import Audiovisual from "../containers/Audiovisual";
import Contacto from "../containers/Contacto";
import NotFound from "../components/NotFound";
import Layout from "../components/Layout";

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [pathname, hash]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/fotografia" element={<Fotografia />} />
          <Route path="/audiovisual" element={<Audiovisual />} />
          <Route path="/formulario" element={<Contacto />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
