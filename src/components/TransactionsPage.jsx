import TransactionForm from './TransactionForm';
import TransactionList from './TransactionList';

const TransactionsPage = () => {
  return (
    <div>
      <div className="transactions-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <TransactionForm />
        <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e2e8f0', padding: '1.25rem' }}>
          <h2 style={{ fontSize: 14, fontWeight: 600, color: '#1a1a2e', marginBottom: '1rem' }}>
            Toate Tranzacțiile
          </h2>
          <TransactionList />
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .transactions-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};

export default TransactionsPage;