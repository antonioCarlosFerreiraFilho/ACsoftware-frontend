// react
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "animate.css";
// Pages
import Home from "./pages/Home/Home";
import Services from "./pages/Services/Services";
import Footer from "./pages/Footer/Footer";
// Components
import Header from "./components/Header/Header";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
