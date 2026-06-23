import React from 'react';
import { Search, Menu } from 'lucide-react';

const navItems = [
  'Politics', 'Sports', 'Entertainment', 'Crypto', 'Tech', 'Polymarket', 'Kalshi', 'AI Insights'
];

const Header = () => {
  return (
    <header className="border-b border-light sticky top-0 bg-[var(--bg-primary)] z-50">
      <div className="container py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button className="md:hidden">
            <Menu size={24} />
          </button>
          
          {/* Logo Area */}
          <div className="text-2xl font-extrabold tracking-tighter flex items-center cursor-pointer">
            <span style={{ color: 'var(--accent-primary)' }}>SWAMI</span>
            <span>SAYS</span>
            <span style={{ color: 'var(--accent-primary)', fontSize: '2.5rem', lineHeight: '1rem', marginLeft: '2px' }}>.</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 font-bold text-sm">
          {navItems.map(item => (
            <a key={item} href="#" className="hover:text-accent-primary uppercase tracking-wide">
              {item}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <button className="text-primary hover:text-accent-primary transition-colors">
            <Search size={20} />
          </button>
          <button className="hidden md:block bg-accent-primary text-white px-4 py-2 text-sm font-bold uppercase tracking-wider hover:bg-accent-secondary transition-colors">
            Subscribe
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
