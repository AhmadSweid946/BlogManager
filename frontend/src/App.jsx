import { Routes, Route } from "react-router-dom";
import Home from "./pages/home.jsx";
import About from "./pages/about.jsx";
import Compose from "./pages/compose.jsx";
import Navbar from "./components/navbar.jsx";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/compose" element={<Compose />} />
      </Routes>
    </>
  );
}

export default App;
