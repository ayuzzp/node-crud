import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import Footer from './src/components/Footer';
import Header from './src/components/Header';

const Layout = () => {
  return (
    <>
    
   <Header/>
      {/* Page content */}
      <main className="container my-4" style={{ minHeight: "80vh" }}>
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
};

export default Layout;
