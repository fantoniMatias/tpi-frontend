import { useState } from "react";
import Home from "./pages/Home";
import Plans from "./pages/Plans.jsx";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleBuy = () => {
    if (!isAuthenticated) {
      setCurrentPage("login");
    } else {
      setCurrentPage("dashboard");
    }
  };

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    setCurrentPage("dashboard");
  };

  return (
    <>
      {currentPage === "home" && <Home setCurrentPage={setCurrentPage} />}
      {currentPage === "plans" && (
        <Plans onBuy={handleBuy} setCurrentPage={setCurrentPage} />
      )}
      {currentPage === "login" && (
        <Login onLoginSuccess={handleLoginSuccess} setCurrentPage={setCurrentPage} />
      )}
      {currentPage === "dashboard" && <Dashboard setCurrentPage={setCurrentPage} />}
    </>
  );
}

export default App;




