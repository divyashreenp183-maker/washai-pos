import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { NewOrder } from './views/NewOrder';
import { Orders } from './views/Orders';
import { Dashboard } from './views/Dashboard';
import { AIInsights } from './views/AIInsights';
import { Customers } from './views/Customers';
import { GarmentAI } from './views/GarmentAI';
import { Inventory } from './views/Inventory';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<NewOrder />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/insights" element={<AIInsights />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/garment-ai" element={<GarmentAI />} />
          <Route path="/inventory" element={<Inventory />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
