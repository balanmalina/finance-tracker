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
        <div className="main-content" style={{ marginLeft: 240, flex: 1, display: 'flex', flexDirection: 'column' }}>
          <TopBar activePage={activePage} />
          <main className="main-padding" style={{ padding: '2rem', flex: 1 }}>
            {pages[activePage]}
          </main>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .main-content { margin-left: 0 !important; }
          .main-padding { padding: 1rem !important; padding-top: 5rem !important; }
        }
      `}</style>
    </FinanceProvider>
  );
}

export default App;