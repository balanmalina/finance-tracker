import Charts from './Charts';
import { useFinance } from '../context/FinanceContext';

const categoryLabels = {
  food: 'Mâncare', transport: 'Transport', salary: 'Salariu',
  entertainment: 'Divertisment', health: 'Sănătate', other: 'Altele'
};

const ChartsPage = () => {
  const { transactions, totalIncome, totalExpense } = useFinance();
  const savingsRate = totalIncome > 0 ? (((totalIncome - totalExpense) / totalIncome) * 100).toFixed(1) : 0;

  return (
    <div>
      <div className="charts-stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }}>
        <div style={{ background: '#fff', borderRadius: 12, padding: '1.25rem', border: '1px solid #e2e8f0' }}>
          <p style={{ fontSize: 12, color: '#94a3b8', marginBottom: 8, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total Venituri</p>
          <p style={{ fontSize: 24, fontWeight: 700, color: '#2d6a4f' }}>{totalIncome.toLocaleString()} RON</p>
        </div>
        <div style={{ background: '#fff', borderRadius: 12, padding: '1.25rem', border: '1px solid #e2e8f0' }}>
          <p style={{ fontSize: 12, color: '#94a3b8', marginBottom: 8, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total Cheltuieli</p>
          <p style={{ fontSize: 24, fontWeight: 700, color: '#e24b4a' }}>{totalExpense.toLocaleString()} RON</p>
        </div>
        <div style={{ background: '#fff', borderRadius: 12, padding: '1.25rem', border: '1px solid #e2e8f0' }}>
          <p style={{ fontSize: 12, color: '#94a3b8', marginBottom: 8, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Rată Economisire</p>
          <p style={{ fontSize: 24, fontWeight: 700, color: '#1a56db' }}>{savingsRate}%</p>
        </div>
      </div>

      <Charts />

      <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e2e8f0', padding: '1.25rem', marginTop: 20, overflowX: 'auto' }}>
        <h2 style={{ fontSize: 14, fontWeight: 600, color: '#1a1a2e', marginBottom: '1rem' }}>Sumar Tranzacții</h2>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14, minWidth: 400 }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
              <th style={{ textAlign: 'left', padding: '8px 12px', color: '#94a3b8', fontWeight: 500 }}>Descriere</th>
              <th style={{ textAlign: 'left', padding: '8px 12px', color: '#94a3b8', fontWeight: 500 }}>Categorie</th>
              <th style={{ textAlign: 'left', padding: '8px 12px', color: '#94a3b8', fontWeight: 500 }}>Data</th>
              <th style={{ textAlign: 'right', padding: '8px 12px', color: '#94a3b8', fontWeight: 500 }}>Sumă</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map(tx => (
              <tr key={tx.id} style={{ borderBottom: '0.5px solid #f1f5f9' }}>
                <td style={{ padding: '10px 12px', color: '#1a1a2e', fontWeight: 500 }}>{tx.description}</td>
                <td style={{ padding: '10px 12px', color: '#64748b' }}>{categoryLabels[tx.category.toLowerCase()] || tx.category}</td>
                <td style={{ padding: '10px 12px', color: '#64748b' }}>{tx.date}</td>
                <td style={{ padding: '10px 12px', textAlign: 'right', fontWeight: 600, color: tx.type === 'income' ? '#2d6a4f' : '#e24b4a' }}>
                  {tx.type === 'income' ? '+' : '-'}{tx.amount.toLocaleString()} RON
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .charts-stats-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};

export default ChartsPage;