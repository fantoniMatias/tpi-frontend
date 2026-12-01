import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Pricing from "../components/Pricing";
import Destacados from "../components/Destacados";
import Footer from "../components/Footer";
import "../styles/home.css";

const PLANES_DESTACADOS = ["Zombie", "Creeper", "Warden"];

export default function Home({ usuario, onBuy, onLogout }) {
  return (
    <div className="home">
      <Navbar usuario={usuario} onLogout={onLogout} />
      <Hero />
      <Features />
      <Pricing onBuy={onBuy} destacados={PLANES_DESTACADOS} />
      <Destacados />
      <Footer />
    </div>
  );
}
