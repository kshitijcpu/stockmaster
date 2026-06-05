
import React, { useMemo, useState, useEffect } from 'react';
import { User, StockLog } from '../types';
import { storage } from '../services/storage';

interface LogsProps {
  user: User;
}

const Logs: React.FC<LogsProps> = ({ user }) => {
  const [logs, setLogs] = useState<StockLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadLogs = async () => {
      const storedLogs = await storage.getLogs(user.id, user.role);
      setLogs(storedLogs);
      setLoading(false);
    };

    loadLogs();
  }, [user.id, user.role]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Activity History</h1>
        <p className="text-slate-500">Full audit trail of all inventory movements and notes.</p>
      </header>

      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[800px]">
          <thead>
            <tr className="bg-slate-50/50">
              <th className="px-6 py-5 text-xs font-black text-slate-400 uppercase tracking-widest">Time</th>
              <th className="px-6 py-5 text-xs font-black text-slate-400 uppercase tracking-widest">User</th>
              <th className="px-6 py-5 text-xs font-black text-slate-400 uppercase tracking-widest">Action</th>
              <th className="px-6 py-5 text-xs font-black text-slate-400 uppercase tracking-widest">Notes</th>
              <th className="px-6 py-5 text-xs font-black text-slate-400 uppercase tracking-widest text-right">Qty</th>
              <th className="px-6 py-5 text-xs font-black text-slate-400 uppercase tracking-widest text-right">Stock</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {logs.length > 0 ? (
              logs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50/80 transition-colors group">
                  <td className="px-6 py-5">
                    <p className="text-sm font-bold text-slate-900">{new Date(log.timestamp).toLocaleDateString()}</p>
                    <p className="text-[10px] text-slate-400 uppercase font-black tracking-tighter">{new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-[10px] font-black border border-indigo-100">
                        {log.userName.charAt(0)}
                      </div>
                      <span className="text-sm text-slate-800 font-bold">{log.userName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${
                        log.type === 'increase' ? 'bg-emerald-500' : 
                        log.type === 'decrease' ? 'bg-rose-500' : 
                        log.type === 'creation' ? 'bg-indigo-500' : 'bg-slate-400'
                      }`} />
                      <span className="text-[11px] font-black uppercase tracking-widest text-slate-600">{log.type}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 max-w-xs">
                    <p className="text-sm text-slate-500 italic font-medium truncate group-hover:whitespace-normal">
                      {log.description || <span className="text-slate-300 opacity-50">—</span>}
                    </p>
                  </td>
                  <td className="px-6 py-5 text-right font-mono font-black">
                    <span className={log.changeAmount > 0 ? 'text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg' : log.changeAmount < 0 ? 'text-rose-600 bg-rose-50 px-2 py-1 rounded-lg' : 'text-slate-400'}>
                      {log.changeAmount > 0 ? '+' : ''}{log.changeAmount}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <span className="text-base font-black text-slate-900">{log.newQuantity}</span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-6 py-24 text-center text-slate-400 italic font-medium">No activity history found. Perform a stock change to see logs.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Logs;
