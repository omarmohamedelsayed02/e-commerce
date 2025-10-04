import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/footer";
import Sidebar from "./components/Sidebar"; 

// 👈 استيراد موفر سلة التسوق
import { CartProvider } from "./context/CartContext"; 

// استيراد صفحات التطبيق
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";


const App = () => {
  return (
    <CartProvider> 
      <div style={{ position: 'relative', minHeight: '100vh' }}>
        
        {/* 1. الشريط الجانبي: يعرض في كل الصفحات */}
        <Sidebar />
        
        {/* 2. شريط التنقل العلوي */}
        <Navbar />

        {/* 3. محتوى الصفحة */}
        <Routes>
          {/* المسار الرئيسي */}
          <Route path="/" element={<Home />} />
          
          {/* مسارات المنتجات */}
          <Route path="/products" element={<Products />} />
          {/* المسار الديناميكي لصفحة التفاصيل */}
          <Route path="/products/:id" element={<ProductDetails />} />
          
          {/* ... (باقي المسارات) ... */}

        </Routes>

        {/* 4. تذييل الصفحة */}
        <Footer />
        
      </div>
    </CartProvider>
  );
};

export default App;