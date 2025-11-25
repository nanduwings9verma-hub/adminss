import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import './App.css';

// Admin Components
import SolutionApproachAdmin from "./components/admin/SolutionApproachAdmin";
import AwardsAccreditationAdmin from "./components/admin/AwardsAccreditationAdmin";
import Service2Page from './components/admin/Service2Page';
import DevelopmentServicesAdmin from "./components/admin/DevelopmentServicesAdmin";
import StapsAdmin from "./components/admin/StapsAdmin";
import IndustryAdmin from "./components/admin/IndustryAdmin";
import FaqAdmin from "./components/admin/FaqAdmin";
import ContactAdmin from "./components/admin/ContactAdmin";

// Public Components
import Home from './components/home/Home';
import SolutionApproach from './components/solution/SolutionApproach';

const AdminCard = ({ title, path, description }) => (
  <Link to={path} className="admin-card">
    <h3>{title}</h3>
    <p>{description}</p>
  </Link>
);

const AdminHome = () => (
  <div className="admin-home">
    <h1>Admin Dashboard</h1>
    <div className="admin-grid">
      <AdminCard 
        title="Solution Approach" 
        path="/admin/solution-approach" 
        description="Manage solution approach section"
      />
      <AdminCard 
        title="Awards & Accreditation" 
        path="/awards" 
        description="Manage awards and accreditations"
      />
      <AdminCard 
        title="Laravel Solutions" 
        path="/laravel-solutions" 
        description="Manage Laravel solutions section"
      />
      <AdminCard 
        title="Development Services" 
        path="/development-services" 
        description="Manage development services"
      />
      <AdminCard 
        title="Steps" 
        path="/steps" 
        description="Manage steps section"
      />
      <AdminCard 
        title="Industry" 
        path="/industry" 
        description="Manage industry section"
      />
      <AdminCard 
        title="FAQ" 
        path="/faq" 
        description="Manage frequently asked questions"
      />
      <AdminCard 
        title="Contact" 
        path="/contact" 
        description="Manage contact information"
      />
    </div>
  </div>
);

const AdminLayout = ({ children }) => {
  const location = useLocation();
  const isHome = location.pathname === '/';
  
  return (
    <div className="App">
      <header>
        <h1>Admin Panel</h1>
        {!isHome && (
          <Link to="/" className="back-button">
            ← Back to Dashboard
          </Link>
        )}
      </header>
      {children}
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <AdminLayout>
            <AdminHome />
          </AdminLayout>
        } />
        <Route path="/admin/solution-approach" element={
          <AdminLayout>
            <SolutionApproachAdmin />
          </AdminLayout>
        } />
        <Route path="/solution-approach" element={
          <SolutionApproach />
        } />
        <Route path="/awards" element={
          <AdminLayout>
            <AwardsAccreditationAdmin />
          </AdminLayout>
        } />
        <Route path="/laravel-solutions" element={
          <AdminLayout>
            <Service2Page />
          </AdminLayout>
        } />
        <Route path="/development-services" element={
          <AdminLayout>
            <DevelopmentServicesAdmin />
          </AdminLayout>
        } />
        <Route path="/steps" element={
          <AdminLayout>
            <StapsAdmin />
          </AdminLayout>
        } />
        <Route path="/industry" element={
          <AdminLayout>
            <IndustryAdmin />
          </AdminLayout>
        } />
        <Route path="/faq" element={
          <AdminLayout>
            <FaqAdmin />
          </AdminLayout>
        } />
        <Route path="/contact" element={
          <AdminLayout>
            <ContactAdmin />
          </AdminLayout>
        } />
        <Route path="/home" element={
          <AdminLayout>
            <Home />
          </AdminLayout>
        } />
      </Routes>
    </Router>
  );
}

export default App;
