import React, { useState } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { formatDate, formatCurrency, cn } from '../lib/utils';
import { Search, Filter, Plus, MoreHorizontal } from 'lucide-react';
import TransactionModal from './TransactionModal';

const TransactionList = () => {
  const { 
    filteredTransactions, 
    role, 
    searchQuery, 
    setSearchQuery, 
    filterType, 
    setFilterType,
  } = useDashboard();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [transactionToEdit, setTransactionToEdit] = useState(null);

  const handleEdit = (transaction) => {
    setTransactionToEdit(transaction);
    setIsModalOpen(true);
  };

  const handleAddNew = () => {
    setTransactionToEdit(null);
    setIsModalOpen(true);
  };

  return (
    <div className="bg-white dark:bg-[#1c1e22] rounded-[24px] shadow-sm border border-gray-100 dark:border-slate-800 overflow-hidden transition-colors">
      <TransactionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        transactionToEdit={transactionToEdit}
      />
      
      <div className="p-6 border-b border-gray-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
           {/* Checkbox for bulk actions if needed */}
           <div className="size-4 rounded border border-slate-300 dark:border-slate-600" />
           <span className="text-sm font-bold text-slate-900 dark:text-white">Activity</span>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search"
              className="pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800/50 border-none rounded-xl text-xs focus:ring-1 focus:ring-indigo-500 w-full text-gray-900 dark:text-white transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <button className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800/50 text-slate-600 dark:text-slate-300 px-4 py-2 rounded-xl text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
            <Filter size={16} />
            Filter
          </button>

          {role === 'admin' && (
            <button 
              onClick={handleAddNew}
              className="flex items-center gap-2 bg-[#ff5722] text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-[#e64a19] transition-colors shadow-lg shadow-orange-500/20"
            >
              <Plus size={16} />
              Add New
            </button>
          )}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50 dark:bg-slate-900/30 text-slate-400 dark:text-slate-500 text-[10px] font-bold uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4 w-10"></th>
              <th className="px-6 py-4">Activity</th>
              <th className="px-6 py-4">Order ID</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Time</th>
              <th className="px-6 py-4">Price</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((t) => (
                <tr key={t.id} className="group hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="size-4 rounded border border-slate-300 dark:border-slate-700 group-hover:border-orange-500 transition-colors" />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="size-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                        <span className="text-xs">
                          {t.category === 'Salary' ? '💰' : t.category === 'Food' ? '🍕' : t.category === 'Rent' ? '🏠' : '📦'}
                        </span>
                      </div>
                      <span className="text-sm font-bold text-slate-900 dark:text-white">{t.description}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs text-slate-500 dark:text-slate-400">INV_{String(t.id).slice(-6)}</td>
                  <td className="px-6 py-4 text-xs text-slate-500 dark:text-slate-400">{formatDate(t.date)}</td>
                  <td className="px-6 py-4 text-xs text-slate-500 dark:text-slate-400">03:45 PM</td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-900 dark:text-white">
                    {formatCurrency(t.amount)}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5">
                      <div className="size-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                      <span className="text-xs font-medium text-slate-600 dark:text-slate-400">Completed</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {role === 'admin' && (
                      <button 
                        onClick={() => handleEdit(t)}
                        className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                      >
                        <MoreHorizontal size={18} />
                      </button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="px-6 py-12 text-center text-slate-400 dark:text-slate-500">
                  No activities found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionList;
