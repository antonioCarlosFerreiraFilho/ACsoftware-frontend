// react
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "animate.css";
// Pages
import Home from "./pages/Home/Home";
import Footer from "./pages/Footer/Footer";
// Components
import Header from "./components/Header/Header";
// Background
import Background from "./components/Background/Background";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
