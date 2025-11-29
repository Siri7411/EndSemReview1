import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import CulturalEnthusiast from "./pages/CulturalEnthusiast";
import TourGuide from "./pages/TourGuide";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./App.css";
import LoginSignup from "./pages/LoginSignup"; // adjust path if needed





function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/enthusiast" element={<CulturalEnthusiast />} />
            <Route path="/guide" element={<TourGuide />} />
            <Route path="/login" element={<LoginSignup />} />



           
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
