import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollManager from "./components/ScrollManager";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import { usePortfolio } from "./hooks/usePortfolio";
import BackToTop from "./components/BackToTop";

function App() {
  const data = usePortfolio();
  const pageTitle = data?.site?.pageTitle;

  useEffect(() => {
    if (pageTitle) document.title = pageTitle;
  }, [pageTitle]);

  if (!data) return <p className="container">Loading...</p>;

  const { profile, site = {} } = data;

  return (
    <BrowserRouter>
      <ScrollManager />
      <Navbar profile={profile} site={site} />
      <main>
        <Routes>
          <Route path="/" element={<Home data={data} />} />
          <Route path="/projects" element={<Projects projects={data.projects} />} />
        </Routes>
      </main>
      <Footer profile={profile} site={site} />
      <BackToTop />
    </BrowserRouter>
  );
}

export default App;