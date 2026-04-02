import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { ShieldAlert, User, HelpCircle, Mail, Bell, Share2, ChevronRight, ArrowLeft, ArrowRight } from 'lucide-react';
import { FiRefreshCw } from "react-icons/fi";
import Sidebar from './Sidebar';
import SummaryCards from './SummaryCards';
import DashboardCharts from './DashboardCharts';
import TransactionList from './TransactionList';
import Insights from './Insights';
import ThemeToggle from './ThemeToggle';
import ThemeWave from './ThemeWave';
import { cn } from '../lib/utils';

const DashboardContent = () => {
  const { role, theme } = useDashboard();

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-[#0f1115] transition-colors duration-300">
      <ThemeWave />
      <Sidebar />

      <main className="flex-1 overflow-y-auto relative z-10 flex flex-col">
        <header className="sticky top-0 z-20 bg-gray-50/80 dark:bg-[#0f1115]/80 backdrop-blur-md px-8 py-4 border-b border-gray-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-slate-400 dark:text-slate-500 text-xs">
              <div className="flex gap-1 mr-4">
                <button className="p-1 hover:bg-slate-200 dark:hover:bg-slate-800 rounded transition-colors"><ArrowLeft size={14} /></button>
                <button className="p-1 hover:bg-slate-200 dark:hover:bg-slate-800 rounded transition-colors"><ArrowRight size={14} /></button>
              </div>
              <span>Fintrixity</span>
              <ChevronRight size={12} />
              <span className="text-slate-900 dark:text-white font-medium">Dashboard</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4 text-slate-500 dark:text-slate-400">
              <button className="hover:text-slate-900 dark:hover:text-white transition-colors"><HelpCircle size={20} /></button>
              <button className="hover:text-slate-900 dark:hover:text-white transition-colors"><Mail size={20} /></button>
              <button className="hover:text-slate-900 dark:hover:text-white transition-colors relative">
                <Bell size={20} />
                <span className="absolute top-0 right-0 size-2 bg-orange-500 rounded-full border-2 border-gray-50 dark:border-[#0f1115]"></span>
              </button>
            </div>
            
            <div className="flex items-center gap-3 pl-6 border-l border-slate-200 dark:border-slate-800">
              <ThemeToggle />
              <div className="size-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 border-2 border-white dark:border-slate-700 shadow-sm overflow-hidden">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${role}`} alt="Avatar" />
              </div>
              <button className="bg-[#ff5722] hover:bg-[#e64a19] text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-lg shadow-orange-500/20">
                <Share2 size={14} />
                Share
              </button>
            </div>
          </div>
        </header>

        <div className="p-8 max-w-[1600px] mx-auto w-full">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Overview</h1>
              <div className="flex gap-2">
                <select className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 outline-none">
                  <option>This Month</option>
                  <option>Last Month</option>
                </select>
                <button className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 flex items-center gap-2 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors">
                  <FiRefreshCw size={12} />
                  Reset Data
                </button>
              </div>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Here is the summary of overall data</p>
            <div id="summary">
              <SummaryCards />
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
            <div id="analytics" className="lg:col-span-4 flex flex-col gap-8">
              <Insights />
            </div>
            <div className="lg:col-span-8">
              <DashboardCharts />
            </div>
          </div>

          <div id="transactions" className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Recent Activities</h2>
            </div>
            <TransactionList />
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardContent;
