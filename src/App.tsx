import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ProductsProvider } from './context/ProductsContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { HomePage } from './pages/HomePage';
import { StoriaPage } from './pages/StoriaPage';
import { CollezionePage } from './pages/CollezionePage';
import { ContattiPage } from './pages/ContattiPage';
import { AdminPage } from './pages/AdminPage';

export const App: React.FC = () => {
  return (
    <ProductsProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col bg-[#FAF8F5] text-[#1F1D1D]">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/storia" element={<StoriaPage />} />
              <Route path="/collezione" element={<CollezionePage />} />
              <Route path="/contatti" element={<ContattiPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </ProductsProvider>
  );
};

export default App;
