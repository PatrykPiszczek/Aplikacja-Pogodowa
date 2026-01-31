import { Routes, Route, Link } from "react-router-dom";
import StronaGlowna from "./pages/StronaGlowna";
import SzczegolyMiasta from "./pages/SzczegolyMiasta";
import Ulubione from "./pages/Ulubione";

export default function App() {
  return (
    <div className="container">
      <nav>
        <Link to="/">🌍 Miasta</Link>
        <Link to="/ulubione">⭐ Ulubione</Link>
      </nav>

      <Routes>
        <Route path="/" element={<StronaGlowna />} />
        <Route path="/miasto/:nazwa" element={<SzczegolyMiasta />} />
        <Route path="/ulubione" element={<Ulubione />} />
      </Routes>
    </div>
  );
}
