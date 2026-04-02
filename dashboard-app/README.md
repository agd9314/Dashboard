# FinDash - Personal Financial Dashboard

A modern, responsive financial dashboard built with React, Vite, and Tailwind CSS.

## Features

### 1. Dashboard Overview
- **Summary Cards**: Real-time tracking of Total Balance, Income, and Expenses.
- **Balance Trend**: Interactive line chart showing wealth accumulation over time.
- **Spending Breakdown**: Categorical pie chart visualization of expenses.

### 2. Transaction Management
- **Full List**: Detailed view of all transactions including date, category, and amount.
- **Search & Filter**: Find transactions by description/category or filter by type (Revenue/Expense).
- **CRUD Operations**: Admin users can add or delete transactions.

### 3. RBAC (Role-Based Access Control) Simulation
- **Admin Role**: Full access to view, add, and delete transactions.
- **Viewer Role**: Read-only access to all data and visualizations.
- **Switcher**: Easily toggle between roles in the sidebar to test UI behavior.

### 4. Smart Insights
- **Automatic Analysis**: Detects the highest spending category.
- **Month-over-Month Comparison**: Calculates spending trends compared to the previous month.
- **Actionable Tips**: Dynamic saving suggestions based on spending patterns.

### 5. Technical Excellence
- **State Management**: React Context API for centralized data handling.
- **Persistent Data**: LocalStorage integration ensures data remains after refresh.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop screens.
- **Modern Stack**: React 19, Tailwind CSS v4, Lucide Icons, and Recharts.

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation
1. Navigate to the project directory:
   ```bash
   cd dashboard-app
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Methodology

This project follows a modular architecture:
- `src/components`: Reusable UI components.
- `src/context`: State management using Context API.
- `src/lib`: Utility functions and shared helpers.
- `src/utils`: Helper methods (merged with lib for simplicity).

The UI was designed with a "Clean & Professional" aesthetic, prioritizing data readability and intuitive navigation.
