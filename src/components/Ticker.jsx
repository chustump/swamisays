import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

// Mock Data for the Ticker
const mockOdds = [
  { id: 1, label: 'ELECTION 2028', option1: 'Dem 48¢', option2: 'Rep 52¢', trend: 'up' },
  { id: 2, label: 'SUPER BOWL LIX', option1: 'Chiefs 60%', option2: '49ers 40%', trend: 'down' },
  { id: 3, label: 'OSCARS BEST PIC', option1: 'Oppenheimer 85%', option2: 'Poor Things 15%', trend: 'neutral' },
  { id: 4, label: 'FED RATE CUT', option1: 'Yes 72%', option2: 'No 28%', trend: 'up' },
  { id: 5, label: 'BTC ALL TIME HIGH', option1: 'Yes 88%', option2: 'No 12%', trend: 'up' },
  { id: 6, label: 'AI BILL PASSED', option1: 'Yes 35%', option2: 'No 65%', trend: 'down' },
];

const TrendIcon = ({ trend }) => {
  if (trend === 'up') return <TrendingUp size={14} className="text-accent" />;
  if (trend === 'down') return <TrendingDown size={14} className="text-[#dc2626]" />;
  return <Minus size={14} className="text-secondary" />;
};

const Ticker = () => {
  return (
    <div style={{ backgroundColor: 'var(--nav-bg)', color: 'var(--nav-text)', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container flex items-center py-2 text-xs font-semibold overflow-x-auto hide-scrollbar">
        <div className="flex items-center gap-6 whitespace-nowrap">
          {mockOdds.map((odd) => (
            <div key={odd.id} className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
              <span className="text-gray-400">{odd.label}</span>
              <span className="text-white">{odd.option1}</span>
              <span className="text-gray-500">/</span>
              <span className="text-white">{odd.option2}</span>
              <TrendIcon trend={odd.trend} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Ticker;
