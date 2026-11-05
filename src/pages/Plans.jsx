import Navbar from "../components/Navbar";
import Pricing from "../components/Pricing";
import Footer from "../components/Footer";

export default function Plans({ usuario, onBuy }) {
  return (
    <div>
      <Navbar usuario={usuario} />
      <Pricing onBuy={onBuy} />
      <Footer />
    </div>
  );
}
