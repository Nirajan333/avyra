import { Routes, Route } from "react-router-dom";
import Header from "./components/layout/Header.jsx";
import Footer from "./components/layout/Footer.jsx";
import ScrollManager from "./components/layout/ScrollManager.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";

// To add a page: create it in src/pages, add a <Route> here and a link in data/site.js
export default function App() {
  return (
    <>
      <ScrollManager />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
