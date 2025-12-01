import React, { useMemo } from 'react';
import { LogEntry, Zone } from '../types';
import { LEVEL_DATA, getZoneFromLevel, ZONE_COLORS } from '../constants';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Clock, Calendar } from 'lucide-react';

interface HistoryViewProps {
  logs: LogEntry[];
}

const HistoryView: React.FC<HistoryViewProps> = ({ logs }) => {
  
  // Calculate distribution
  const distributionData = useMemo(() => {
    if (logs.length === 0) return [];
    
    let hyperCount = 0;
    let windowCount = 0;
    let hypoCount = 0;

    logs.forEach(log => {
      const zone = getZoneFromLevel(log.level);
      if (zone === 'hyper') hyperCount++;
      else if (zone === 'window') windowCount++;
      else hypoCount++;
    });

    return [
      { name: 'Hiperactivación', value: hyperCount, color: ZONE_COLORS.hyper },
      { name: 'Ventana', value: windowCount, color: ZONE_COLORS.window },
      { name: 'Hipoactivación', value: hypoCount, color: ZONE_COLORS.hypo },
    ];
  }, [logs]);

  // Calculate daily pattern
  const dailyPattern = useMemo(() => {
    // Group by hour buckets (Morning 6-12, Afternoon 12-18, Evening 18-24, Night 0-6)
    // Simplified: Just last 7 days of entries for a line chart
    const recentLogs = [...logs].sort((a, b) => a.timestamp - b.timestamp).slice(-20);
    return recentLogs.map(log => ({
      date: new Date(log.timestamp).toLocaleDateString(undefined, {  month: 'short', day: 'numeric' }),
      time: new Date(log.timestamp).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' }),
      level: log.level
    }));
  }, [logs]);

  // Common causes
  const topCauses = useMemo(() => {
    const causes: Record<string, number> = {};
    logs.forEach(log => {
      log.tags.forEach(tag => {
        causes[tag] = (causes[tag] || 0) + 1;
      });
    });
    return Object.entries(causes)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
  }, [logs]);

  const sortedLogs = [...logs].sort((a, b) => b.timestamp - a.timestamp).slice(0, 20);

  if (logs.length === 0) {
    return (
      <div className="p-8 text-center text-gray-500">
        <p>Aún no hay registros. ¡Registra tu primer estado para ver estadísticas!</p>
      </div>
    );
  }

  return (
    <div className="pb-24 space-y-8 animate-fade-in">
      
      {/* Distribution Chart */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Distribución de Tiempo</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={distributionData}
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {distributionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-center gap-4 text-xs">
          {distributionData.map((d) => (
            <div key={d.name} className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: d.color }}></div>
              <span>{d.name} ({Math.round((d.value / logs.length) * 100)}%)</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent History List */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-800 px-2">Registros Recientes</h3>
        {sortedLogs.map(log => {
           const info = LEVEL_DATA[log.level];
           return (
             <div key={log.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4">
               <div className={`text-2xl w-12 h-12 flex items-center justify-center rounded-full bg-gray-50 border ${info.zone === 'hyper' ? 'border-orange-200' : info.zone === 'window' ? 'border-green-200' : 'border-blue-200'}`}>
                 {info.emoji}
               </div>
               <div className="flex-1">
                 <div className="flex justify-between items-center mb-1">
                   <span className={`font-semibold ${info.colorClass}`}>Nivel {log.level}: {info.label}</span>
                   <span className="text-xs text-gray-400 flex items-center gap-1">
                     <Clock size={12}/>
                     {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                   </span>
                 </div>
                 <div className="text-xs text-gray-500 mb-1">
                    {new Date(log.timestamp).toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })}
                 </div>
                 {log.note && <p className="text-sm text-gray-700 italic mb-2">"{log.note}"</p>}
                 <div className="flex flex-wrap gap-1">
                   {log.tags.map(tag => (
                     <span key={tag} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">{tag}</span>
                   ))}
                 </div>
               </div>
             </div>
           );
        })}
      </div>

      {/* Top Causes */}
      {topCauses.length > 0 && (
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
           <h3 className="text-lg font-bold text-gray-800 mb-4">Disparadores Comunes</h3>
           <div className="space-y-3">
             {topCauses.map(([cause, count], idx) => (
               <div key={cause} className="flex items-center gap-2">
                 <div className="w-6 text-center font-bold text-gray-300">{idx + 1}</div>
                 <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                   <div className="h-full bg-slate-500" style={{ width: `${(count / topCauses[0][1]) * 100}%` }}></div>
                 </div>
                 <div className="text-sm font-medium w-24 text-right">{cause} ({count})</div>
               </div>
             ))}
           </div>
        </div>
      )}
    </div>
  );
};

export default HistoryView;