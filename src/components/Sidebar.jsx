import React from 'react';

const Sidebar = ({ type }) => {
  const trendingData = [
    { id: 1, text: "OpenAI Q-Star Release Date Market Explodes", market: "Tech", price: "Yes 45¢" },
    { id: 2, text: "Will the Fed cut rates by 50 bps in November?", market: "Economy", price: "Yes 82¢" },
    { id: 3, text: "Oscars 2025: Best Picture Predictions", market: "Entertainment", price: "Oppenheimer 90%" },
    { id: 4, text: "SpaceX Starship Launch Success Odds", market: "Tech", price: "Yes 95¢" },
    { id: 5, text: "Next James Bond Actor Market Heats Up", market: "Entertainment", price: "Aaron Taylor-Johnson 60%" }
  ];

  const editorsPicks = [
    { id: 1, text: "How AI is changing the landscape of prediction markets.", author: "Swami Desk" },
    { id: 2, text: "The ethics of betting on political outcomes.", author: "Policy Team" },
    { id: 3, text: "Are sports odds becoming too accurate?", author: "Sports Analytics" }
  ];

  const data = type === 'trending' ? trendingData : editorsPicks;
  const title = type === 'trending' ? "Trending Markets" : "Editors' Picks";

  return (
    <div className="p-6 rounded-lg border border-light" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="flex items-center gap-2 mb-4">
        <div className="w-2 h-2 bg-accent-primary rounded-full"></div>
        <h3 className="text-sm font-extrabold uppercase tracking-widest text-accent-primary">
          {title}
        </h3>
      </div>
      
      <div className="flex flex-col gap-4">
        {data.map((item, index) => (
          <div key={item.id} className="flex gap-4 group cursor-pointer border-b border-light pb-4 last:border-0 last:pb-0">
            <span className="text-3xl font-extrabold transition-colors" style={{ color: 'var(--border-dark)' }}>
              {index + 1}
            </span>
            <div>
              <h4 className="text-base font-bold leading-tight group-hover:text-accent-primary transition-colors">
                {item.text}
              </h4>
              {type === 'trending' ? (
                <div className="flex items-center gap-2 mt-2 text-xs font-semibold">
                  <span className="text-secondary uppercase">{item.market}</span>
                  <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                  <span className="text-accent-success">{item.price}</span>
                </div>
              ) : (
                <div className="mt-2 text-xs text-secondary font-medium">
                  {item.author}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      
      <button className="mt-6 w-full py-2 text-sm font-bold uppercase tracking-wider border transition-colors" style={{ color: 'var(--accent-primary)', borderColor: 'var(--accent-primary)' }}>
        View All {type === 'trending' ? 'Markets' : 'Picks'}
      </button>
    </div>
  );
};

export default Sidebar;
