import { Route, Routes, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Pizzalar from "./pages/Pizzalar";
import Qelyenaltilar from "./pages/Qelyenaltilar";
import Souslar from "./pages/Souslar";
import Ickiler from "./pages/Ickiler";
import Desertler from "./pages/Desertler";
import Navbar from "./components/Navbar";
import 'bootstrap/dist/css/bootstrap.min.css';  
import Sebet from "./components/Sebet/Sebet";
import { CartProvider } from "./cart/CartContext";



function App() {
  return (
    <CartProvider>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Home" element={<Navigate to="/" replace />} />
          <Route path="/Pizzalar" element={<Pizzalar />} />
          <Route path="/Qelyenaltilar" element={<Qelyenaltilar />} />
          <Route path="/Souslar" element={<Souslar />} />
          <Route path="/Ickiler" element={<Ickiler />} />
          <Route path="/Desertler" element={<Desertler />} />
          <Route path="/Sebet" element={<Sebet />} />
        </Routes>
      </div>
    </CartProvider>
  );
}

export default App;


