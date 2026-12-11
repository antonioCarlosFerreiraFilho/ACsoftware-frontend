// react
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "animate.css";
// Pages
import Home from "./pages/Home/Home";
import Services from "./pages/Services/Services";
import ServiceId from "./pages/ServiceId/ServiceId";
import Footer from "./pages/Footer/Footer";
import About from "./pages/About/About";
import Budget from "./pages/Budget/Budget";
import EnterpriseContact from "./pages/EnterpriseContact/EnterpriseContact";
// Componentss
import Header from "./components/Header/Header";
import Loading from "./components/PageLoading/PageLoading";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";

function App() {
  return (
    <>
      <BrowserRouter>
        <ScrollToTop />
        <Loading />
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/service/:id" element={<ServiceId />} />
          <Route path="/about" element={<About />} />
          <Route path="/budget" element={<Budget />} />
          <Route path="/contact" element={<EnterpriseContact />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
