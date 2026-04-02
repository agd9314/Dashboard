import React, { useState } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Cell
} from 'recharts';
import { formatCurrency, cn } from '../lib/utils';

const DashboardCharts = () => {
  const { theme } = useDashboard();
  const isDark = theme === 'dark';
  const [period, setPeriod] = useState('Yearly');

  const data = [
    { name: 'Jan', value: 30000 },
    { name: 'Feb', value: 25000 },
    { name: 'Mar', value: 45000, highlight: true },
    { name: 'Apr', value: 32000 },
    { name: 'May', value: 40000 },
    { name: 'Jun', value: 38000 },
    { name: 'Jul', value: 28000 },
  ];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#1c1e22] text-white p-3 rounded-xl border border-slate-700 shadow-xl text-xs">
          <p className="text-slate-400 mb-1">July 23, 2026</p>
          <div className="flex justify-between gap-4 mb-1">
            <span>Cashflow</span>
            <span className="font-bold">{formatCurrency(payload[0].value)}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-red-400">Inflow</span>
            <span className="font-bold text-red-400">-$7,456.00</span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white dark:bg-[#1c1e22] border border-gray-100 dark:border-slate-800 p-6 rounded-[24px] shadow-sm h-full flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Cash Flow</h3>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">$540,323.45</h2>
        </div>
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
          {['Monthly', 'Yearly'].map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={cn(
                "px-4 py-1.5 rounded-lg text-xs font-bold transition-all",
                period === p 
                  ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm" 
                  : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
              )}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
      
      <div className="flex-1 min-h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="0" vertical={false} stroke={isDark ? "#2d3036" : "#f1f5f9"} />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              fontSize={10} 
              fontWeight="bold"
              tick={{ fill: isDark ? '#64748b' : '#94a3b8' }}
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              fontSize={10} 
              fontWeight="bold"
              tick={{ fill: isDark ? '#64748b' : '#94a3b8' }}
              tickFormatter={(value) => `${value / 1000}k`}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'transparent' }} />
            <Bar 
              dataKey="value" 
              radius={[10, 10, 10, 10]} 
              barSize={32}
            >
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.highlight ? 'url(#colorHighlight)' : isDark ? '#2d3036' : '#e2e8f0'} 
                  className="transition-all duration-300"
                />
              ))}
            </Bar>
            <defs>
              <linearGradient id="colorHighlight" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ff7043" />
                <stop offset="100%" stopColor="#ff5722" />
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default DashboardCharts;
