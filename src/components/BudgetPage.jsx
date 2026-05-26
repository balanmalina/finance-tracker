import { useState } from 'react';
import { useFinance } from '../context/FinanceContext';

const defaultBudgets = [
  { category: 'food', label: 'Mâncare', budget: 500, color: '#1D9E75' },
  { category: 'transport', label: 'Transport', budget: 200, color: '#1a56db' },
  { category: 'entertainment', label: 'Divertisment', budget: 300, color: '#EF9F27' },
  { category: 'health', label: 'Sănătate', budget: 400, color: '#e24b4a' },
  { category: 'other', label: 'Altele', budget: 200, color: '#888780' },
];

const BudgetPage = () => {
  const { transactions } = useFinance();
  const [budgets, setBudgets] = useState(defaultBudgets);
  const [editing, setEditing] = useState(null);

  const getSpent = (category) => {
    return transactions
      .filter(tx => tx.type === 'expense' && tx.category === category)
      .reduce((sum, tx) => sum + tx.amount, 0);
  };

  return (
    <div>
      <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e2e8f0', padding: '1.5rem', marginBottom: 20 }}>
        <h2 style={{ fontSize: 16, fontWeight: 600, color: '#1a1a2e', marginBottom: '1.5rem' }}>
          Buget & Obiective Lunare
        </h2>

        {budgets.map((b, i) => {
          const spent = getSpent(b.category);
          const percent = Math.min((spent / b.budget) * 100, 100).toFixed(0);
          const isOver = spent > b.budget;

          return (
            <div key={b.category} style={{ marginBottom: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, flexWrap: 'wrap', gap: 8 }}>
                <span style={{ fontSize: 14, fontWeight: 500, color: '#1a1a2e' }}>{b.label}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  {editing === i ? (
                    <input
                      type="number"
                      value={b.budget}
                      onChange={e => {
                        const newBudgets = [...budgets];
                        newBudgets[i].budget = parseFloat(e.target.value) || 0;
                        setBudgets(newBudgets);
                      }}
                      onBlur={() => setEditing(null)}
                      autoFocus
                      style={{ width: 90, padding: '4px 8px', fontSize: 13, borderRadius: 6, border: '1px solid #e2e8f0' }}
                    />
                  ) : (
                    <span
                      onClick={() => setEditing(i)}
                      style={{ fontSize: 13, color: '#64748b', cursor: 'pointer', textDecoration: 'underline dotted' }}
                    >
                      {spent.toLocaleString()} / {b.budget.toLocaleString()} RON
                    </span>
                  )}
                  <span style={{
                    fontSize: 12, fontWeight: 600, padding: '2px 8px', borderRadius: 20,
                    background: isOver ? '#FCEBEB' : '#d8f3dc',
                    color: isOver ? '#e24b4a' : '#2d6a4f'
                  }}>
                    {isOver ? '⚠️ Depășit' : `${percent}%`}
                  </span>
                </div>
              </div>

              <div style={{ height: 8, borderRadius: 4, background: '#f1f5f9', overflow: 'hidden' }}>
                <div style={{
                  height: '100%', borderRadius: 4,
                  width: `${percent}%`,
                  background: isOver ? '#e24b4a' : b.color,
                  transition: 'width 0.4s ease'
                }} />
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e2e8f0', padding: '1.5rem' }}>
        <h2 style={{ fontSize: 16, fontWeight: 600, color: '#1a1a2e', marginBottom: '0.5rem' }}>
          💡 Sfaturi
        </h2>
        <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.6 }}>
          Click pe sumă pentru a edita bugetul pentru fiecare categorie. Bara roșie indică că ai depășit bugetul setat.
        </p>
      </div>
    </div>
  );
};

export default BudgetPage;