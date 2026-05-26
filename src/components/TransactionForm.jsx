import { useState } from 'react';
import { useFinance } from '../context/FinanceContext';

const categoryLabels = {
  food: 'Mâncare',
  transport: 'Transport',
  salary: 'Salariu',
  entertainment: 'Divertisment',
  health: 'Sănătate',
  other: 'Altele'
};

const TransactionForm = () => {
  const { addTransaction } = useFinance();

  const [form, setForm] = useState({
    description: '',
    amount: '',
    type: 'expense',
    category: 'other',
    date: new Date().toISOString().split('T')[0]
  });

  const handleSubmit = () => {
    if (!form.description || !form.amount) return;
    addTransaction({ ...form, amount: parseFloat(form.amount) });
    setForm({
      description: '',
      amount: '',
      type: 'expense',
      category: 'other',
      date: new Date().toISOString().split('T')[0]
    });
  };

  const categories = ['food', 'transport', 'salary', 'entertainment', 'health', 'other'];

  return (
    <div style={{ background: 'var(--card-bg, white)', borderRadius: 12, border: '0.5px solid #e5e7eb', padding: '1.25rem', marginBottom: '1rem' }}>
      <h2 style={{ fontSize: 14, fontWeight: 500, color: '#6b7280', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
        Adaugă Tranzacție
      </h2>

      <div style={{ display: 'flex', gap: 0, borderRadius: 8, overflow: 'hidden', border: '0.5px solid #e5e7eb', marginBottom: '1rem' }}>
        <button
          onClick={() => setForm(f => ({ ...f, type: 'income' }))}
          style={{ flex: 1, padding: '8px', fontSize: 13, border: 'none', cursor: 'pointer', background: form.type === 'income' ? '#E1F5EE' : 'transparent', color: form.type === 'income' ? '#1D9E75' : '#6b7280', fontWeight: form.type === 'income' ? 500 : 400 }}
        >
          + Venit
        </button>
        <button
          onClick={() => setForm(f => ({ ...f, type: 'expense' }))}
          style={{ flex: 1, padding: '8px', fontSize: 13, border: 'none', cursor: 'pointer', background: form.type === 'expense' ? '#FCEBEB' : 'transparent', color: form.type === 'expense' ? '#E24B4A' : '#6b7280', fontWeight: form.type === 'expense' ? 500 : 400 }}
        >
          - Cheltuială
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 8 }}>
        <input
          placeholder="Descriere"
          value={form.description}
          onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
        />
        <input
          type="number"
          placeholder="Sumă"
          value={form.amount}
          onChange={e => setForm(f => ({ ...f, amount: e.target.value }))}
        />
        <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
          {categories.map(c => <option key={c} value={c}>{categoryLabels[c]}</option>)}
        </select>
        <input
          type="date"
          value={form.date}
          onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
        />
      </div>

      <button onClick={handleSubmit} style={{ width: '100%', padding: '9px', background: '#1D9E75', color: 'white', border: 'none', borderRadius: 8, fontSize: 14, fontWeight: 500, cursor: 'pointer', marginTop: 4 }}>
        Adaugă Tranzacție
      </button>
    </div>
  );
};

export default TransactionForm;