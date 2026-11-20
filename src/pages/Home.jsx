import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Pricing from "../components/Pricing";
import Destacados from "../components/Destacados";
import Footer from "../components/Footer";
import "../styles/home.css";

// Planes que se muestran en el inicio. El resto está en la página de planes.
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
