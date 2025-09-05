import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Lookbook from "./pages/Lookbook";
import DondeComprar from "./pages/DondeComprar";
import Accesorios from "./pages/Accesorios";
import Navbar from "./components/Navbar";
import "./styles/index.scss";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/lookbook" element={<Lookbook />} />
        <Route path="/donde-comprar" element={<DondeComprar />} />
        
        <Route path="/accesorios" element={<Accesorios/>}/>
      </Routes>
    </Router>
  );
}

export default App;


