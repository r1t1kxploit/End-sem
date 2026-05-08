import React, { useState, useEffect, useCallback } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import { 
  Navigation, 
  Zap, 
  Map as MapIcon, 
  Newspaper, 
  Users, 
  Activity,
  Globe,
  Database
} from 'lucide-react';

// Components
import Header from './components/Header';
import SummaryCard from './components/SummaryCard';
import ISSMap from './components/ISSMap';
import PeopleInSpace from './components/PeopleInSpace';
import SpeedChart from './components/SpeedChart';
import NewsChart from './components/NewsChart';
import NewsList from './components/NewsList';
import Chatbot from './components/Chatbot';
import { SkeletonStat } from './components/Loader';
import ErrorState from './components/ErrorState';

// Hooks
import { useISSData } from './hooks/useISSData';
import { useNewsData } from './hooks/useNewsData';
import { getTheme, setTheme as saveTheme } from './utils/localStorage';
import { formatCoord, formatSpeed } from './utils/formatters';

export default function App() {
  // Theme management
  const [theme, setTheme] = useState(getTheme());

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveTheme(theme);
  }, [theme]);

  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

  // Data fetching
  const issData = useISSData();
  const newsData = useNewsData();

  // Filter by source from news chart
  const [selectedSource, setSelectedSource] = useState(null);
  
  useEffect(() => {
    if (selectedSource) {
      newsData.setSearch(selectedSource);
      // Scroll to news section
      document.getElementById('news-section')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [selectedSource]);

  const handleRefreshAll = async () => {
    const toastId = toast.loading('Refreshing all data...');
    try {
      await Promise.all([
        issData.refresh(),
        newsData.refresh()
      ]);
      toast.success('Dashboard updated!', { id: toastId });
    } catch (err) {
      toast.error('Some data failed to update', { id: toastId });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-cosmic-900 transition-colors duration-300">
      <Toaster position="top-center" />
      
      <Header 
        theme={theme} 
        toggleTheme={toggleTheme} 
        onRefreshAll={handleRefreshAll}
        lastUpdated={issData.lastUpdated}
      />

      <main className="flex-1 max-w-screen-2xl mx-auto px-4 sm:px-6 py-6 w-full space-y-6">
        
        {/* Summary Stats Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {issData.loading && !issData.position ? (
            Array.from({ length: 5 }).map((_, i) => <SkeletonStat key={i} />)
          ) : (
            <>
              <SummaryCard 
                label="Latitude" 
                value={formatCoord(issData.position?.latitude)} 
                icon={<Navigation size={16} />}
                accent
              />
              <SummaryCard 
                label="Longitude" 
                value={formatCoord(issData.position?.longitude)} 
                icon={<Globe size={16} />}
                accent
              />
              <SummaryCard 
                label="Current Speed" 
                value={formatSpeed(issData.speed)} 
                sub={issData.speed ? "Relative to Earth" : "Calculating..."}
                icon={<Zap size={16} className="text-amber-500" />}
              />
              <SummaryCard 
                label="ISS Location" 
                value={issData.locationName || "Over Water"} 
                sub="Nearest Region"
                icon={<MapIcon size={16} className="text-emerald-500" />}
              />
              <SummaryCard 
                label="People in Space" 
                value={issData.people?.number ?? 0} 
                sub={`${issData.people?.people?.length || 0} active astronauts`}
                icon={<Users size={16} className="text-indigo-500" />}
              />
            </>
          )}
        </section>

        {/* Top Content: Map and Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Live Map */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold flex items-center gap-2">
                  <MapIcon size={20} className="text-space-500" />
                  Live ISS Tracker
                </h2>
                <div className="flex items-center gap-2">
                  <span className="flex h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-xs font-medium text-slate-500 uppercase tracking-tighter">Live Path</span>
                </div>
              </div>
              {issData.error && !issData.position ? (
                <div className="card h-[480px] flex items-center justify-center">
                  <ErrorState message={issData.error} onRetry={issData.refresh} />
                </div>
              ) : (
                <ISSMap position={issData.position} positions={issData.positions} />
              )}
            </div>
          </div>

          <div className="space-y-6">
            {/* People and Charts Sidebar */}
            <PeopleInSpace people={issData.people} loading={issData.loading} />
            <SpeedChart speedHistory={issData.speedHistory} />
          </div>
        </div>

        {/* Middle Content: News Analytics and distribution */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
             <NewsChart 
              articles={newsData.articles} 
              onFilterBySource={(name) => setSelectedSource(name === selectedSource ? null : name)} 
            />
          </div>
          <div className="lg:col-span-2 card p-6 flex flex-col justify-center">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-space-100 dark:bg-space-900/30 flex items-center justify-center flex-shrink-0 text-space-600">
                <Activity size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg">Dashboard Intelligence</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Monitoring {issData.positionCount} data points from the International Space Station and analyzing {newsData.articles.length} global news reports.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-2">
              <div className="p-3 rounded-xl bg-slate-100/50 dark:bg-cosmic-800/50 border border-slate-100 dark:border-cosmic-700">
                <p className="text-[10px] uppercase text-slate-400 font-bold mb-1">Data Freshness</p>
                <p className="text-sm font-mono">{issData.lastUpdated ? issData.lastUpdated.toLocaleTimeString() : '---'}</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-100/50 dark:bg-cosmic-800/50 border border-slate-100 dark:border-cosmic-700">
                <p className="text-[10px] uppercase text-slate-400 font-bold mb-1">Tracking Nodes</p>
                <p className="text-sm font-mono">{issData.positions.length}</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-100/50 dark:bg-cosmic-800/50 border border-slate-100 dark:border-cosmic-700">
                <p className="text-[10px] uppercase text-slate-400 font-bold mb-1">Articles Found</p>
                <p className="text-sm font-mono">{newsData.articles.length}</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-100/50 dark:bg-cosmic-800/50 border border-slate-100 dark:border-cosmic-700">
                <p className="text-[10px] uppercase text-slate-400 font-bold mb-1">System Status</p>
                <p className="text-sm font-bold text-emerald-500">Operational</p>
              </div>
            </div>
          </div>
        </div>

        {/* News Section */}
        <div id="news-section" className="pt-4 pb-12">
          <NewsList 
            filtered={newsData.filtered}
            articles={newsData.articles}
            loading={newsData.loading}
            error={newsData.error}
            isStale={newsData.isStale}
            search={newsData.search}
            setSearch={newsData.setSearch}
            sortBy={newsData.sortBy}
            setSortBy={newsData.setSortBy}
            onRefresh={newsData.refresh}
            sourceFilter={newsData.search}
            clearSourceFilter={() => newsData.setSearch('')}
          />
        </div>

      </main>

      {/* AI Chatbot */}
      <Chatbot issData={issData} newsData={newsData} />

      {/* Footer */}
      <footer className="bg-white dark:bg-cosmic-800 border-t border-slate-200 dark:border-cosmic-700 py-8 px-4">
        <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-space-600 text-white flex items-center justify-center">
              <Database size={12} />
            </div>
            <span className="text-sm font-bold text-slate-600 dark:text-slate-300">SpaceDash v1.0</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Real-time ISS orbital data provided by Open-Notify API. News aggregated via NewsAPI.
          </p>
          <div className="flex gap-4 text-xs font-medium text-slate-400">
            <span>Production Ready</span>
            <span>React + Vite</span>
            <span>Tailwind CSS</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
