import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Pricing from "../components/Pricing";
import Footer from "../components/Footer";

// Planes que se muestran en el inicio. El resto está en la página de planes.
const PLANES_DESTACADOS = ["Zombie", "Creeper", "Warden"];

export default function Home({ usuario, onBuy }) {
  return (
    <div>
      <Navbar usuario={usuario} />
      <Hero />
      <Features />
      <Pricing onBuy={onBuy} destacados={PLANES_DESTACADOS} />
      <Footer />
    </div>
  );
}
