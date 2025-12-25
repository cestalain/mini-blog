import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import SubNavbar from "./components/SubNavbar";
import Home from "./pages/Home";
import Aquarelles from "./pages/Aquarelles";
import Petanque from "./pages/Petanque";
import Auvergne from "./pages/Auvergne";
import Contact from "./pages/Contact";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <SubNavbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/aquarelles" element={<Aquarelles />} />
          <Route path="/aquarelles/:subpage" element={<Aquarelles />} />
          <Route path="/petanque" element={<Petanque />} />
          <Route path="/petanque/:subpage" element={<Petanque />} />
          <Route path="/auvergne" element={<Auvergne />} />
          <Route path="/auvergne/:subpage" element={<Auvergne />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/contact/:subpage" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
