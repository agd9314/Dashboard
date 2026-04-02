import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { formatCurrency, cn } from '../lib/utils';
import { Plus, MoreVertical } from 'lucide-react';

const WalletItem = ({ currency, amount, limit, status, flag, color }) => (
  <div className="bg-white dark:bg-[#1c1e22]/50 border border-gray-100 dark:border-slate-800 p-4 rounded-2xl relative overflow-hidden group transition-all duration-300 hover:border-orange-500/50 hover:scale-[1.02]">
    <div className="absolute inset-0 border border-transparent group-hover:border-orange-500/20 rounded-2xl pointer-events-none transition-colors" />
    <div className="flex justify-between items-start mb-4">
      <div className="flex items-center gap-2">
        <span className="text-xl">{flag}</span>
        <span className="text-xs font-bold text-slate-900 dark:text-white uppercase">{currency}</span>
      </div>
      <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
        <MoreVertical size={16} />
      </button>
    </div>
    <div className="mb-2">
      <h4 className="text-lg font-bold text-slate-900 dark:text-white">{formatCurrency(amount)}</h4>
      <p className="text-[10px] text-slate-400 dark:text-slate-500">Limit is {limit} a month</p>
    </div>
    <div className="flex items-center gap-1.5 mt-4">
      <div className={cn("size-1.5 rounded-full", status === 'Active' ? "bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.5)]" : "bg-slate-300 dark:bg-slate-700")} />
      <span className={cn("text-[10px] font-medium", status === 'Active' ? "text-orange-500" : "text-slate-400")}>{status}</span>
    </div>
  </div>
);

const Insights = () => {
  const wallets = [
    { currency: 'USD', amount: 24678, limit: '$10k', status: 'Active', flag: '🇺🇸' },
    { currency: 'EUR', amount: 28345, limit: '€8k', status: 'Active', flag: '🇪🇺' },
    { currency: 'AUD', amount: 20517.52, limit: '$10k', status: 'Active', flag: '🇦🇺' },
    { currency: 'GBP', amount: 25000, limit: '£7.5k', status: 'Inactive', flag: '🇬🇧' },
  ];

  return (
    <div className="bg-white dark:bg-[#1c1e22] border border-gray-100 dark:border-slate-800 p-6 rounded-[24px] shadow-sm h-full">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">My Wallet</h3>
          <p className="text-[10px] text-slate-400 dark:text-slate-500">Today 1 USD = 122.20 BDT</p>
        </div>
        <button className="bg-orange-500 hover:bg-orange-600 text-white text-[10px] font-bold py-1.5 px-3 rounded-lg flex items-center gap-1 transition-colors">
          <Plus size={14} />
          Add New
        </button>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        {wallets.map((wallet, index) => (
          <WalletItem key={index} {...wallet} />
        ))}
      </div>
    </div>
  );
};

export default Insights;
