
import React, { useMemo, useState, useEffect } from 'react';
import { User, InventoryItem, UserRole } from '../types';
import { storage } from '../services/storage';
import { ICONS } from '../constants';
import StatCard from '../components/StatCard';
import { Link } from 'react-router-dom';
import { GoogleGenAI } from '@google/genai';

interface DashboardProps {
  user: User;
}

const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiInsight, setAiInsight] = useState<string | null>(null);

  useEffect(() => {
    const loadInventory = async () => {
      const inventory = await storage.getInventory(user.id, user.role);
      setItems(inventory);
      setLoading(false);
    };

    loadInventory();
  }, [user.id, user.role]);

  const stats = useMemo(() => {
    return {
      total: items.length,
      lowStock: items.filter(i => i.quantity > 0 && i.quantity <= i.lowStockLevel).length,
      outOfStock: items.filter(i => i.quantity === 0).length,
    };
  }, [items]);

  const generateInsights = async () => {
    setIsAnalyzing(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const inventorySummary = items.map(i => ({
        name: i.name,
        qty: i.quantity,
        lowLevel: i.lowStockLevel
      }));

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `You are a professional business inventory consultant. Analyze this inventory data and provide 3 short, actionable strategic tips for the manager. Be concise and professional.
        Data: ${JSON.stringify(inventorySummary)}`
      });

      setAiInsight(response.text || "Unable to generate insights at this time.");
    } catch (error) {
      console.error("AI Analysis Error:", error);
      setAiInsight("Error connecting to AI advisor. Please try again later.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
          <p className="text-slate-500">Welcome, {user.name}. Here is your current stock status.</p>
        </div>
        <button 
          onClick={generateInsights}
          disabled={isAnalyzing}
          className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 text-white px-5 py-2.5 rounded-xl font-bold shadow-lg shadow-indigo-100 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
        >
          {isAnalyzing ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <ICONS.Sparkles className="w-5 h-5" />
          )}
          <span>{isAnalyzing ? 'Analyzing...' : 'AI Insights'}</span>
        </button>
      </header>

      {/* AI Insights Display */}
      {aiInsight && (
        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 relative overflow-hidden animate-in slide-in-from-top-4 duration-300">
          <div className="absolute top-0 right-0 p-4 text-indigo-200">
            <ICONS.Sparkles className="w-12 h-12 opacity-20" />
          </div>
          <div className="flex items-start gap-4">
            <div className="bg-white p-2 rounded-lg shadow-sm">
              <ICONS.Sparkles className="w-5 h-5 text-indigo-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-indigo-900 mb-2">Smart Recommendations</h3>
              <div className="text-indigo-800 text-sm leading-relaxed whitespace-pre-wrap">
                {aiInsight}
              </div>
            </div>
            <button onClick={() => setAiInsight(null)} className="text-indigo-300 hover:text-indigo-500">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <StatCard label="Total Products" value={stats.total} icon={ICONS.Inventory} color="indigo" />
        <StatCard label="Low Stock Items" value={stats.lowStock} icon={ICONS.Dashboard} color="orange" />
        <StatCard label="Out of Stock" value={stats.outOfStock} icon={ICONS.Add} color="rose" />
      </div>

      <div className="space-y-6">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-50 flex items-center justify-between">
            <h2 className="font-bold text-slate-900">Urgent: Low Stock Alerts</h2>
            <Link to="/inventory" className="text-sm font-semibold text-indigo-600 hover:text-indigo-700">Manage Inventory</Link>
          </div>
          <div className="divide-y divide-slate-50">
            {items.filter(i => i.quantity <= i.lowStockLevel).length > 0 ? (
              items.filter(i => i.quantity <= i.lowStockLevel).map(item => (
                <div key={item.id} className="p-4 flex items-center gap-4 hover:bg-slate-50 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
                    <ICONS.Inventory className="w-5 h-5 text-slate-400" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-slate-900">{item.name}</p>
                    <p className="text-xs text-slate-500">Stock updated recently</p>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold ${item.quantity === 0 ? 'text-rose-600' : 'text-orange-600'}`}>
                      {item.quantity} left
                    </p>
                    <p className="text-[10px] uppercase font-bold text-slate-400">Limit: {item.lowStockLevel}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-12 text-center">
                <p className="text-slate-400 italic">No low stock items. Everything looks good!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
