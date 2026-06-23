import React from 'react';
import Ticker from './Ticker';
import Header from './Header';

const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Ticker />
      <Header />
      <main className="flex-1">
        {children}
      </main>
      
      {/* Simple Footer */}
      <footer className="border-t py-8 mt-8 text-center text-sm" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-light)' }}>
        <div className="container">
          <p>© {new Date().getFullYear()} SwamiSays.ai. All rights reserved.</p>
          <p className="mt-2 text-xs">Prediction markets for Sports, Politics, and Entertainment.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
