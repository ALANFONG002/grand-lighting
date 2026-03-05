import { BrowserRouter, Routes, Route } from "react-router-dom";
import { StoreProvider } from "./context/StoreContext";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import { About, Contact } from "./pages/AboutContact";
import AdminRoute from "./admin/AdminRoute";
import "./styles/globals.css";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <StoreProvider>
          <Routes>
            {/* Admin — own layout, protected by AuthProvider */}
            <Route path="/admin" element={<AdminRoute />} />

            {/* Public site */}
            <Route path="/*" element={
              <>
                <Navbar />
                <main>
                  <Routes>
                    <Route path="/"            element={<Home />} />
                    <Route path="/shop"        element={<Shop />} />
                    <Route path="/product/:slug" element={<ProductDetail />} />
                    <Route path="/about"       element={<About />} />
                    <Route path="/contact"     element={<Contact />} />
                  </Routes>
                </main>
                <Footer />
              </>
            }/>
          </Routes>
        </StoreProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
