import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { LanguageProvider } from "./contexts/LanguageContext";
import { Toaster } from "./components/sonner";

import Landing from "./pages/Landing";
import Admin from "./pages/Admin";
import Properties from "./pages/Properties";
import PropertyDetail from "./pages/PropertyDetail";

function App() {
  return (
    <LanguageProvider>
      <div className="App">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/property/:id" element={<PropertyDetail />} />
            <Route path="/properties" element={<Properties />} />
          </Routes>
        </BrowserRouter>

        <Toaster position="top-right" richColors />
      </div>
    </LanguageProvider>
  );
}

export default App;