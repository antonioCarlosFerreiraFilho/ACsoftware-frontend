// react
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "animate.css";
// Pages
import Home from "./pages/Home/Home";
// Components
import Header from "./components/Header/Header";
// Background
import Background from "./components/Background/Background";

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
