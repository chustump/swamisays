import React from 'react';
import Layout from './components/Layout';
import Hero from './components/Hero';
import NewsGrid from './components/NewsGrid';
import Sidebar from './components/Sidebar';

function App() {
  return (
    <Layout>
      <div className="container py-8">
        {/* Main Content Grid like CoinDesk */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
          
          {/* Top Section: Hero + Top Sidebar */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }} className="md-hero-grid">
            <div style={{ gridColumn: 'span 1' }} className="main-col">
              <Hero />
            </div>
            <div className="sidebar-col">
              <Sidebar type="trending" />
            </div>
          </div>

          <div className="border-b mb-4"></div>

          {/* Bottom Section: NewsGrid + Secondary Sidebar */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }} className="md-news-grid">
            <div className="main-col">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold tracking-tight">Latest Insights</h2>
              </div>
              <NewsGrid />
            </div>
            <div className="sidebar-col">
              <Sidebar type="editors" />
            </div>
          </div>

        </div>
      </div>
    </Layout>
  );
}

export default App;
