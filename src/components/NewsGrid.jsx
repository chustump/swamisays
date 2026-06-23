import React from 'react';

const newsItems = [
  {
    id: 1,
    title: "AGI Timelines Compress: Prediction Markets Now Target 2026",
    category: "AI Insights",
    tagColor: "bg-blue-100 text-blue-700",
    image: "/images/news_ai.png",
    author: "Tech Swami",
    time: "3 hours ago"
  },
  {
    id: 2,
    title: "Swing State Models Update: Pennsylvania Leans Red in Latest Kalshi Contracts",
    category: "Politics",
    tagColor: "bg-red-100 text-red-700",
    image: "/images/news_politics.png",
    author: "Elections Desk",
    time: "4 hours ago"
  },
  {
    id: 3,
    title: "Best Director Oscars Odds Shift Dramatically After Guild Awards",
    category: "Entertainment",
    tagColor: "bg-purple-100 text-purple-700",
    image: "/images/news_entertainment.png",
    author: "Hollywood Predict",
    time: "6 hours ago"
  }
];

const NewsGrid = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {newsItems.map((item) => (
        <div key={item.id} className="article-card flex flex-col h-full border rounded-sm overflow-hidden hover:shadow-lg" style={{ borderColor: 'var(--border-light)' }}>
          <div className="article-image-container h-48 w-full">
            <img src={item.image} alt={item.category} className="article-image" />
          </div>
          <div className="p-4 flex flex-col flex-1" style={{ backgroundColor: 'var(--bg-secondary)' }}>
            <div className="mb-2">
              <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-sm ${item.tagColor}`}>
                {item.category}
              </span>
            </div>
            <h3 className="text-lg font-bold tracking-tight mb-4 flex-1 article-title">
              {item.title}
            </h3>
            <div className="flex items-center justify-between text-xs font-medium mt-auto pt-4 border-t" style={{ borderColor: 'var(--border-light)', color: 'var(--text-tertiary)' }}>
              <span>{item.author}</span>
              <span>{item.time}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default NewsGrid;
