import { useState } from 'react';
import { FinanceProvider } from './context/FinanceContext';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import Dashboard from './components/Dashboard';
import TransactionsPage from './components/TransactionsPage';
import ChartsPage from './components/ChartsPage';
import BudgetPage from './components/BudgetPage';
import SettingsPage from './components/SettingsPage';

const pages = {
  dashboard: <Dashboard />,
  transactions: <TransactionsPage />,
  charts: <ChartsPage />,
  budget: <BudgetPage />,
  settings: <SettingsPage />
};

function App() {
  const [activePage, setActivePage] = useState('dashboard');

  return (
    <FinanceProvider>
      <div style={{ display: 'flex', minHeight: '100vh', background: '#F0F2F5' }}>
        <Sidebar activePage={activePage} setActivePage={setActivePage} />
        <div style={{ marginLeft: 240, flex: 1, display: 'flex', flexDirection: 'column' }}>
          <TopBar activePage={activePage} />
          <main style={{ padding: '2rem', flex: 1 }}>
            {pages[activePage]}
          </main>
        </div>
      </div>
    </FinanceProvider>
  );
}

export default App;