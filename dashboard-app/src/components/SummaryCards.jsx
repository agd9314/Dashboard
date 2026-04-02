import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { formatCurrency, cn } from '../lib/utils';
import { Wallet, Briefcase, PieChart, ArrowUpRight, MoreHorizontal, ArrowRight } from 'lucide-react';

const SummaryCard = ({ title, amount, icon: Icon, colorClass, subtitle, percentage, isPrimary }) => (
  <div className={cn(
    "w-full p-6 rounded-[24px] relative overflow-hidden group transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:border-orange-500/50",
    isPrimary 
      ? "bg-gradient-to-br from-[#ff5722] via-[#ff7043] to-[#ff8a65] text-white" 
      : "bg-white dark:bg-[#1c1e22] border border-gray-100 dark:border-slate-800"
  )}>
    {/* Orange hover glow effect */}
    {!isPrimary && (
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-orange-500/30 rounded-[24px] transition-colors duration-300 pointer-events-none" />
    )}
    
    <div className="flex justify-between items-start mb-6">
      <div className={cn(
        "p-3 rounded-2xl",
        isPrimary ? "bg-white/20" : "bg-slate-50 dark:bg-slate-800"
      )}>
        <Icon size={24} className={isPrimary ? "text-white" : "text-slate-900 dark:text-white"} />
      </div>
      <button className={isPrimary ? "text-white/70 hover:text-white" : "text-slate-400 hover:text-slate-600"}>
        <MoreHorizontal size={20} />
      </button>
    </div>
    
    <div className="relative z-10">
      <h3 className={cn(
        "text-sm font-medium mb-1",
        isPrimary ? "text-white/80" : "text-slate-500 dark:text-slate-400"
      )}>
        {title}
      </h3>
      <p className={cn(
        "text-xs mb-4",
        isPrimary ? "text-white/60" : "text-slate-400 dark:text-slate-500"
      )}>
        {subtitle}
      </p>
      
      <div className="flex items-end justify-between">
        <div>
          <h2 className={cn(
            "text-3xl font-bold mb-1",
            isPrimary ? "text-white" : "text-slate-900 dark:text-white"
          )}>
            {formatCurrency(amount)}
          </h2>
          {percentage && (
            <div className={cn(
              "flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full w-fit mt-1",
              isPrimary ? "bg-white/20 text-white" : "bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400"
            )}>
              {percentage}
              <ArrowUpRight size={10} />
            </div>
          )}
        </div>
        
        <button className={cn(
          "flex items-center gap-2 text-xs font-medium transition-colors",
          isPrimary ? "text-white/80 hover:text-white" : "text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300"
        )}>
          {isPrimary ? "See details" : title === "Savings account" ? "View summary" : "Analyze performance"}
          <ArrowRight size={14} />
        </button>
      </div>
    </div>

    {!isPrimary && (
       <div className="absolute -right-8 -top-8 size-32 bg-gradient-to-br from-slate-100 to-transparent dark:from-slate-700/20 dark:to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
    )}
  </div>
);

const SummaryCards = () => {
  const { stats } = useDashboard();

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <SummaryCard 
        isPrimary
        title="My balance" 
        amount={stats.balance} 
        icon={Wallet} 
        subtitle="Wallet Overview & Spending"
        percentage="+1.5%"
      />
      <SummaryCard 
        title="Savings account" 
        amount={stats.income} 
        icon={Briefcase} 
        subtitle="Steady Growth Savings"
        percentage="+3.2%"
      />
      <SummaryCard 
        title="Investment portfolio" 
        amount={stats.expenses} 
        icon={PieChart} 
        subtitle="Track Your Wealth Growth"
        percentage="+4.7%"
      />
    </div>
  );
};

export default SummaryCards;
