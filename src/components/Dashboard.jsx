import { useFinance } from '../context/FinanceContext';
import Charts from './Charts';
import TransactionList from './TransactionList';

const Dashboard = () => {
  const { totalIncome, totalExpense, balance, transactions } = useFinance();

  const metrics = [
    { label: 'Sold', value: `${balance.toLocaleString()} RON`, color: balance >= 0 ? '#2d6a4f' : '#e24b4a', bg: balance >= 0 ? '#d8f3dc' : '#FCEBEB' },
    { label: 'Total Venituri', value: `${totalIncome.toLocaleString()} RON`, color: '#2d6a4f', bg: '#d8f3dc' },
    { label: 'Total Cheltuieli', value: `${totalExpense.toLocaleString()} RON`, color: '#e24b4a', bg: '#FCEBEB' },
    { label: 'Tranzacții', value: transactions.length, color: '#1a56db', bg: '#e8f0fe' },
  ];

  return (
    <div>
      <div className="metrics-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        {metrics.map((m, i) => (
          <div key={i} style={{ background: '#fff', borderRadius: 12, padding: '1.25rem', border: '1px solid #e2e8f0' }}>
            <p style={{ fontSize: 12, color: '#94a3b8', marginBottom: 8, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{m.label}</p>
            <p style={{ fontSize: 24, fontWeight: 700, color: m.color }}>{m.value}</p>
            <div style={{ marginTop: 8, height: 4, borderRadius: 2, background: m.bg }}>
              <div style={{ height: '100%', width: '60%', borderRadius: 2, background: m.color, opacity: 0.5 }} />
            </div>
          </div>
        ))}
      </div>

      <Charts />

      <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e2e8f0', padding: '1.25rem' }}>
        <h2 style={{ fontSize: 14, fontWeight: 600, color: '#1a1a2e', marginBottom: '1rem' }}>
          Tranzacții Recente
        </h2>
        <TransactionList />
      </div>

      <style>{`
        @media (max-width: 768px) {
          .metrics-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 480px) {
          .metrics-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;