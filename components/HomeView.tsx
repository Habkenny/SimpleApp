
import React, { useEffect, useState } from 'react';
import { RefreshCw, Sun, Cloud, CloudRain, ExternalLink, Play, Quote } from 'lucide-react';
import { getDailyBriefing, speakText } from '../services/gemini';
import { BriefingData } from '../types';

const HomeView: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [briefing, setBriefing] = useState<BriefingData | null>(null);

  const fetchBriefing = async () => {
    setLoading(true);
    try {
      const data = await getDailyBriefing();
      setBriefing(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBriefing();
  }, []);

  const getWeatherIcon = (condition: string) => {
    const c = condition.toLowerCase();
    if (c.includes('rain')) return <CloudRain className="text-blue-500" />;
    if (c.includes('cloud')) return <Cloud className="text-slate-500" />;
    return <Sun className="text-amber-500" />;
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] gap-4">
        <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
        <p className="text-slate-500 font-medium animate-pulse">Consulting the digital oracle...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex justify-between items-center px-2">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Good day.</h1>
          <p className="text-slate-500">Here's your Pulse update.</p>
        </div>
        <button 
          onClick={fetchBriefing}
          className="p-2 bg-white rounded-full shadow-sm border border-slate-100 text-slate-600 hover:text-indigo-600 active:scale-95 transition-all"
        >
          <RefreshCw size={20} />
        </button>
      </header>

      {/* Weather Card */}
      <div className="glass-effect p-6 rounded-3xl flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-white rounded-2xl shadow-inner">
            {briefing && getWeatherIcon(briefing.weather.condition)}
          </div>
          <div>
            <p className="text-3xl font-bold text-slate-900">{briefing?.weather.temp}</p>
            <p className="text-slate-500 font-medium capitalize">{briefing?.weather.condition}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Local Outlook</p>
          <p className="text-sm text-slate-400">Palo Alto, CA</p>
        </div>
      </div>

      {/* Summary Card */}
      <section className="space-y-3">
        <div className="flex items-center justify-between px-2">
          <h2 className="text-lg font-bold text-slate-800">Executive Summary</h2>
          <button 
            onClick={() => briefing && speakText(briefing.summary)}
            className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-full"
          >
            <Play size={12} fill="currentColor" /> LISTEN
          </button>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm">
          <p className="text-slate-600 leading-relaxed italic">
            "{briefing?.summary}"
          </p>
        </div>
      </section>

      {/* Headlines */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-800 px-2">Latest Intel</h2>
        <div className="space-y-3">
          {briefing?.headlines.map((item, idx) => (
            <a 
              key={idx} 
              href={item.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-start justify-between bg-white p-4 rounded-2xl border border-slate-100 hover:border-indigo-200 transition-colors group"
            >
              <div className="flex-1 pr-4">
                <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest mb-1 block">
                  {item.source}
                </span>
                <h3 className="text-slate-800 font-semibold text-sm leading-snug group-hover:text-indigo-700">
                  {item.title}
                </h3>
              </div>
              <ExternalLink size={16} className="text-slate-300 mt-1" />
            </a>
          ))}
        </div>
      </section>

      {/* Recommendation */}
      <section className="bg-indigo-600 p-6 rounded-3xl text-white shadow-lg shadow-indigo-100 overflow-hidden relative">
        <div className="relative z-10 flex items-start gap-4">
          <Quote className="text-indigo-300 shrink-0" size={32} />
          <div>
            <h3 className="font-bold text-lg mb-1">Pulse Pro-Tip</h3>
            <p className="text-indigo-50 leading-relaxed text-sm">
              {briefing?.recommendation}
            </p>
          </div>
        </div>
        <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-indigo-500/30 rounded-full blur-3xl"></div>
      </section>

      <div className="h-24"></div>
    </div>
  );
};

export default HomeView;
