import React from 'react';
import { DashboardProvider } from './context/DashboardContext';
import DashboardContent from './components/DashboardContent';
import './app.css';

function App() {
  return (
    <DashboardProvider>
      <DashboardContent />
    </DashboardProvider>
  );
}

export default App;