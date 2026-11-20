import Navbar from "../components/Navbar";
import Pricing from "../components/Pricing";
import Footer from "../components/Footer";

export default function Plans({ usuario, onBuy, onLogout }) {
  return (
    <div>
      <Navbar usuario={usuario} onLogout={onLogout} />
      <div className="planes-fondo">
        <Pricing onBuy={onBuy} />
      </div>
      <Footer />
    </div>
  );
}
