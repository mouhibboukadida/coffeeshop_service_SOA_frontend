import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Menu from './pages/Menu';
import CartPage from './pages/CartPage';
import OrderForm from './components/OrderForm';
import OrderConfirmation from './pages/OrderConfirmation';
import MyOrdersPage from './pages/MyOrdersPage';
import EditOrderPage from './pages/EditOrderPage'; // <-- 1. Importer la page
export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/order" element={<OrderForm />} />
          <Route path="/confirmation" element={<OrderConfirmation />} />
          <Route path="/my-orders" element={<MyOrdersPage />} />
          
          {/* 2. Ajouter cette route */}
          <Route path="/edit/:id" element={<EditOrderPage />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}