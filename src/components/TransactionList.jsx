import { useFinance } from '../context/FinanceContext';

const categoryIcons = {
  food: '🍔',
  transport: '🚗',
  salary: '💼',
  entertainment: '🎬',
  health: '❤️',
  other: '📦'
};

const categoryLabels = {
  food: 'Mâncare',
  transport: 'Transport',
  salary: 'Salariu',
  entertainment: 'Divertisment',
  health: 'Sănătate',
  other: 'Altele'
};

const TransactionList = () => {
  const { transactions, deleteTransaction } = useFinance();

  return (
    <div style={{ background: 'white', borderRadius: 12, border: '0.5px solid #e5e7eb', padding: '1.25rem' }}>
      <h2 style={{ fontSize: 14, fontWeight: 500, color: '#6b7280', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
        Tranzacții
      </h2>

      {transactions.length === 0 && (
        <p style={{ color: '#9ca3af', fontSize: 14, textAlign: 'center', padding: '2rem 0' }}>
          Nicio tranzacție încă
        </p>
      )}

      <div style={{ maxHeight: 320, overflowY: 'auto' }}>
        {[...transactions].reverse().map(tx => (
          <div key={tx.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderBottom: '0.5px solid #f3f4f6' }}>
            <div style={{
              width: 36, height: 36, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16,
              background: tx.type === 'income' ? '#E1F5EE' : '#FCEBEB'
            }}>
              {categoryIcons[tx.category.toLowerCase()]}
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontSize: 14, fontWeight: 500, color: '#111827', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {tx.description}
              </p>
              <span style={{ fontSize: 12, color: '#9ca3af' }}>
                {categoryLabels[tx.category.toLowerCase()] || tx.category} • {tx.date}
              </span>
            </div>

            <span style={{ fontSize: 14, fontWeight: 500, color: tx.type === 'income' ? '#1D9E75' : '#E24B4A', flexShrink: 0 }}>
              {tx.type === 'income' ? '+' : '-'}{tx.amount.toLocaleString()} RON
            </span>

            <button onClick={() => deleteTransaction(tx.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#d1d5db', fontSize: 16, padding: '2px' }}>
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransactionList;