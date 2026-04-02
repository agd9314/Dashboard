import React, { useState, useEffect } from "react";
import {
  FiBarChart,
  FiChevronDown,
  FiChevronsRight,
  FiDollarSign,
  FiHome,
  FiSearch,
  FiGrid,
  FiFileText,
  FiRefreshCw,
  FiPlayCircle,
  FiMessageSquare,
  FiZap,
} from "react-icons/fi";
import { motion } from "framer-motion";
import { useDashboard } from '../context/DashboardContext';
import { User, ShieldCheck } from 'lucide-react';
import { cn } from '../lib/utils';

const Sidebar = () => {
  const [open, setOpen] = useState(true);
  const [selected, setSelected] = useState("Dashboard");
  const { role, setRole } = useDashboard();

  useEffect(() => {
    const sections = ['summary', 'analytics', 'transactions'];
    const options = ['Dashboard', 'Analytics', 'Transactions'];
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const index = sections.indexOf(entry.target.id);
          if (index !== -1) {
            setSelected(options[index]);
          }
        }
      });
    }, { threshold: 0.5 });

    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav
      layout
      className="h-screen shrink-0 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f1115] p-4 z-50 transition-colors duration-300 overflow-y-auto overflow-x-hidden relative flex flex-col"
      style={{
        width: open ? "260px" : "80px",
      }}
    >
      <TitleSection open={open} />

      <div className="mb-6">
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder={open ? "Search" : ""}
            className={cn(
              "w-full bg-slate-100 dark:bg-slate-800/50 border-none rounded-xl py-2 pl-10 pr-4 text-xs focus:ring-1 focus:ring-indigo-500 transition-all",
              !open && "w-10 pl-10 overflow-hidden"
            )}
          />
          {open && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-slate-400 bg-white dark:bg-slate-800 px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700">⌘ K</span>}
        </div>
      </div>

      <div className="space-y-1 mb-8">
        <Option
          Icon={FiGrid}
          title="Dashboard"
          selected={selected}
          setSelected={setSelected}
          onClick={() => handleScroll('summary')}
          open={open}
        />
        <Option
          Icon={FiBarChart}
          title="Analytics"
          selected={selected}
          setSelected={setSelected}
          onClick={() => handleScroll('analytics')}
          open={open}
          notifs={20}
        />
        <Option
          Icon={FiDollarSign}
          title="Transactions"
          selected={selected}
          setSelected={setSelected}
          onClick={() => handleScroll('transactions')}
          open={open}
        />
        <Option
          Icon={FiFileText}
          title="Invoices"
          selected={selected}
          setSelected={setSelected}
          open={open}
        />
      </div>

      {open && <p className="text-[10px] font-bold text-slate-400 uppercase mb-2 px-2 tracking-wider">Features</p>}
      <div className="space-y-1 mb-auto">
        <Option
          Icon={FiRefreshCw}
          title="Recurring"
          selected={selected}
          setSelected={setSelected}
          open={open}
          notifs={16}
        />
        <Option
          Icon={FiPlayCircle}
          title="Subscriptions"
          selected={selected}
          setSelected={setSelected}
          open={open}
        />
        <Option
          Icon={FiMessageSquare}
          title="Feedback"
          selected={selected}
          setSelected={setSelected}
          open={open}
        />
      </div>



      <div className={cn("mt-4 px-2 transition-opacity duration-200", open ? "opacity-100" : "opacity-0 pointer-events-none")}>
        <div className="mb-12">
          <label className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase mb-1 block px-2">Role</label>
          <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-md">
            <button
              onClick={() => setRole('viewer')}
              className={cn(
                "flex-1 flex items-center justify-center gap-1 py-1 rounded text-[10px] font-medium transition-all",
                role === 'viewer' ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm" : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
              )}
            >
              <User size={12} />
              Viewer
            </button>
            <button
              onClick={() => setRole('admin')}
              className={cn(
                "flex-1 flex items-center justify-center gap-1 py-1 rounded text-[10px] font-medium transition-all",
                role === 'admin' ? "bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm" : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
              )}
            >
              <ShieldCheck size={12} />
              Admin
            </button>
          </div>
        </div>
      </div>

      <ToggleClose open={open} setOpen={setOpen} />
    </motion.nav>
  );
};

const Option = ({ Icon, title, selected, setSelected, onClick, open, notifs }) => {
  const isActive = selected === title;
  return (
    <motion.button
      layout
      onClick={() => {
        setSelected(title);
        if (onClick) onClick();
      }}
      className={cn(
        "relative flex h-10 w-full items-center rounded-xl transition-all duration-200",
        isActive 
          ? "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm" 
          : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/30"
      )}
    >
      <motion.div
        layout
        className="grid h-full w-12 place-content-center text-lg"
      >
        <Icon className={cn(isActive && "text-slate-900 dark:text-white")} />
      </motion.div>
      {open && (
        <motion.span
          layout
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-xs font-medium"
        >
          {title}
        </motion.span>
      )}

      {notifs && open && (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute right-3 top-1/2 -translate-y-1/2 size-5 rounded-full bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-[9px] font-bold flex items-center justify-center text-slate-600 dark:text-slate-300 shadow-sm"
        >
          {notifs}
        </motion.span>
      )}
    </motion.button>
  );
};

const TitleSection = ({ open }) => {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-3 p-1">
        <Logo />
        {open && (
          <motion.div
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <span className="block text-sm font-bold dark:text-white">Fintrixity</span>
          </motion.div>
        )}
      </div>
    </div>
  );
};

const Logo = () => {
  return (
    <motion.div
      layout
      className="size-10 shrink-0 flex items-center justify-center rounded-xl bg-gradient-to-br from-[#ff5722] to-[#ff8a65] shadow-lg shadow-orange-500/20"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 50 39"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="fill-white"
      >
        <path d="M16.4992 2H37.5808L22.0816 24.9729H1L16.4992 2Z" />
        <path d="M17.4224 27.102L11.4192 36H33.5008L49 13.0271H32.7024L23.2064 27.102H17.4224Z" />
      </svg>
    </motion.div>
  );
};

const ToggleClose = ({ open, setOpen }) => {
  return (
    <button
      onClick={() => setOpen((pv) => !pv)}
      className="absolute bottom-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
    >
      <FiChevronsRight className={cn("text-lg transition-transform", open && "rotate-180")} />
    </button>
  );
};

export default Sidebar;
