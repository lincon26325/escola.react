import React from "react";
import NavBar from "./components/navbar";
import Home from "./components/home";
import Escola from "./components/escola";
import SobreMim from "./components/sobreMim";
import Footer from "./components/footer";
import "./index.css";

export default function App() {
  return (
    <div className="font-sans">
      <NavBar />
      <Home />
      <Escola />
      <SobreMim />
      <Footer/>
    </div>
  );
}