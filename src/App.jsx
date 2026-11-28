import { BrowserRouter as HashRouter, Route, Routes } from 'react-router-dom';

import Footer from './components/Footer/Footer.jsx'
import TopBanner from './components/TopBanner/TopBanner.jsx'
import NavBar from './components/NavBar/NavBar.jsx';
import Home from './pages/Home/Home.jsx';
import Products from './pages/Products/Products.jsx';
import Downloads from './pages/Downloads/Downloads.jsx';
import ProductDetail from './pages/ProductDetail/ProductDetail.jsx';

import { setItem } from './utils/localStorage.js';

import productsJson from './data/products.json';

import './App.css';
import CartDetail from './pages/CartDetail/CartDetail.jsx';
import FAQs from './pages/FAQs/FAQs.jsx';
import Contact from './pages/Contact/Contact.jsx';

const storeLocalData = async() => {
  setItem("products", productsJson)
}

function App() {
  storeLocalData();

  return (
    <>
      <HashRouter>
        <TopBanner />
        <NavBar />
        <div className="contentContainer">
          <Routes>
            <Route index element={<Home />} />
            <Route path="cart-detail" element={<CartDetail />} />
            <Route path="/contact" element={<Contact />}/>
            <Route path="/downloads" element={<Downloads />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/faqs" element={<FAQs />} />
          </Routes>
        </div>
        <Footer />
      </HashRouter>
    </>
  )
}

export default App