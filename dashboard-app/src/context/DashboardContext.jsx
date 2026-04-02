import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';

const DashboardContext = createContext();

const initialTransactions = [
  { id: 1, date: '2026-03-01', amount: 5000, type: 'revenue', category: 'Salary', description: 'Monthly Salary' },
  { id: 2, date: '2026-03-05', amount: 120, type: 'expense', category: 'Food', description: 'Groceries' },
  { id: 3, date: '2026-03-10', amount: 450, type: 'expense', category: 'Rent', description: 'Utilities' },
  { id: 4, date: '2026-03-15', amount: 200, type: 'revenue', category: 'Freelance', description: 'Logo Design' },
  { id: 5, date: '2026-03-20', amount: 80, type: 'expense', category: 'Transport', description: 'Gas' },
  { id: 6, date: '2026-03-25', amount: 1500, type: 'expense', category: 'Rent', description: 'Monthly Rent' },
  { id: 7, date: '2026-04-01', amount: 5200, type: 'revenue', category: 'Salary', description: 'Monthly Salary' },
  { id: 8, date: '2026-04-02', amount: 45, type: 'expense', category: 'Food', description: 'Lunch' },
];

export const DashboardProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('dashboard_transactions');
    return saved ? JSON.parse(saved) : initialTransactions;
  });
  const [role, setRole] = useState('admin'); // 'admin' or 'viewer'
  const [theme, setThemeState] = useState(() => {
    const saved = localStorage.getItem('dashboard_theme');
    return saved || 'light';
  });
  const [isAnimating, setIsAnimating] = useState(false);
  const [targetTheme, setTargetTheme] = useState(null);
  const [waveOrigin, setWaveOrigin] = useState({ x: '50%', y: '50%' });
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');

  useEffect(() => {
    localStorage.setItem('dashboard_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('dashboard_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.style.backgroundColor = '#0f1115';
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.backgroundColor = '#f9fafb';
    }
  }, [theme]);

  const setTheme = (newTheme, origin = { x: '50%', y: '50%' }) => {
    if (newTheme === theme || isAnimating) return;
    
    setIsAnimating(true);
    setTargetTheme(newTheme);
    setWaveOrigin(origin);
    
    // The wave animation takes about 800ms
    // We change the theme midway (at 400ms) for a clean swap
    setTimeout(() => {
      setThemeState(newTheme);
    }, 400);

    setTimeout(() => {
      setIsAnimating(false);
      setTargetTheme(null);
    }, 1000);
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const addTransaction = (transaction) => {
    setTransactions(prev => [...prev, { ...transaction, id: Date.now() }]);
  };

  const updateTransaction = (updated) => {
    setTransactions(prev => prev.map(t => t.id === updated.id ? updated : t));
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const filteredTransactions = useMemo(() => {
    return transactions
      .filter(t => {
        const matchesSearch = t.description.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             t.category.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesType = filterType === 'all' || t.type === filterType;
        return matchesSearch && matchesType;
      })
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [transactions, searchQuery, filterType]);

  const stats = useMemo(() => {
    const income = transactions.filter(t => t.type === 'revenue').reduce((acc, t) => acc + t.amount, 0);
    const expenses = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
    return {
      income,
      expenses,
      balance: income - expenses
    };
  }, [transactions]);

  return (
    <DashboardContext.Provider value={{
      transactions,
      filteredTransactions,
      role,
      setRole,
      theme,
      setTheme,
      isAnimating,
      targetTheme,
      waveOrigin,
      toggleTheme,
      searchQuery,
      setSearchQuery,
      filterType,
      setFilterType,
      stats,
      addTransaction,
      updateTransaction,
      deleteTransaction
    }}>
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => useContext(DashboardContext);
