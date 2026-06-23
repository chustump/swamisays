import React from 'react';

const Hero = () => {
  return (
    <div className="grid md:grid-cols-2 gap-6 h-full">
      {/* Main Feature */}
      <div className="article-card relative group col-span-1 md:col-span-1 lg:col-span-1">
        <div className="article-image-container h-64 md:h-96">
          <img src="/images/hero_main.png" alt="Election Prediction" className="article-image" />
        </div>
        <div className="mt-4">
          <span className="category-tag politics">Politics</span>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mt-2 mb-3 article-title" style={{ fontFamily: 'var(--font-serif)' }}>
            AI Models Forecast 2028 Election Shift Following Key Swing State Polling Data
          </h1>
          <p className="text-secondary text-lg mb-4">
            Polymarket volume surges as SwamiSays sentiment analysis indicates a 6% swing towards Republican candidates in the latest aggregation.
          </p>
          <div className="flex items-center gap-2 text-sm text-tertiary font-medium">
            <span>By AI Analyst</span>
            <span>•</span>
            <span>2 hours ago</span>
          </div>
        </div>
      </div>

      {/* Secondary Features Grid */}
      <div className="flex flex-col gap-6 border-t md:border-t-0 md:border-l border-light pt-6 md:pt-0 md:pl-6">
        
        {/* Sub Feature 1 */}
        <div className="article-card flex-1 flex flex-col sm:flex-row md:flex-col gap-4">
          <div className="article-image-container w-full sm:w-1/3 md:w-full h-32 md:h-48">
            <img src="/images/hero_sub1.png" alt="Crypto Market" className="article-image" />
          </div>
          <div className="flex-1">
            <span className="category-tag crypto">Crypto</span>
            <h2 className="text-xl font-bold tracking-tight mt-2 mb-2 article-title">
              Bitcoin's Q4 Trajectory: Neural Networks Predict New ATH Before Year-End
            </h2>
            <div className="flex items-center gap-2 text-xs text-tertiary font-medium">
              <span>By Swami Crypto</span>
              <span>•</span>
              <span>5 hours ago</span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-b border-light hidden md:block"></div>

        {/* Sub Feature 2 */}
        <div className="article-card flex-1 flex flex-col sm:flex-row md:flex-col gap-4 border-t border-light pt-6 md:border-t-0 md:pt-0">
          <div className="article-image-container w-full sm:w-1/3 md:w-full h-32 md:h-48">
            <img src="/images/hero_sub2.png" alt="Sports Prediction" className="article-image" />
          </div>
          <div className="flex-1">
            <span className="category-tag sports">Sports</span>
            <h2 className="text-xl font-bold tracking-tight mt-2 mb-2 article-title">
              Super Bowl LIX: Advanced Play-by-Play Models Favor the Chiefs
            </h2>
            <div className="flex items-center gap-2 text-xs text-tertiary font-medium">
              <span>By Sports Algorithm</span>
              <span>•</span>
              <span>12 hours ago</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Hero;
