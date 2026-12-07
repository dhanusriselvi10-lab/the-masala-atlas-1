import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { IntroLoader } from './components/IntroLoader';
import { Layout } from './components/Layout';
import { About } from './pages/About';
import { Cart } from './pages/Cart';
import { Contact } from './pages/Contact';
import { ExploreIndia } from './pages/ExploreIndia';
import { Home } from './pages/Home';
import { ProductDetails } from './pages/ProductDetails';
import { Recipes } from './pages/Recipes';
import { Shop } from './pages/Shop';

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <IntroLoader />
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:slug" element={<ProductDetails />} />
            <Route path="/explore-india" element={<ExploreIndia />} />
            <Route path="/recipes" element={<Recipes />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </CartProvider>
  );
}
