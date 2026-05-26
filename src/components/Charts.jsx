import { useFinance } from '../context/FinanceContext';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';

const COLORS = ['#1D9E75', '#E24B4A', '#EF9F27', '#378ADD', '#9F7AEA', '#888780'];

const categoryLabels = {
  food: 'Mâncare', transport: 'Transport', salary: 'Salariu',
  entertainment: 'Divertisment', health: 'Sănătate', other: 'Altele'
};

const Charts = () => {
  const { transactions } = useFinance();

  const monthlyData = transactions.reduce((acc, tx) => {
    const month = tx.date.slice(0, 7);
    if (!acc[month]) acc[month] = { month, income: 0, expense: 0 };
    if (tx.type === 'income') acc[month].income += tx.amount;
    else acc[month].expense += tx.amount;
    return acc;
  }, {});

  const barData = Object.values(monthlyData).sort((a, b) => a.month.localeCompare(b.month));

  const categoryData = transactions
    .filter(tx => tx.type === 'expense')
    .reduce((acc, tx) => {
      const key = tx.category.toLowerCase();
      const existing = acc.find(a => a.name === key);
      if (existing) existing.value += tx.amount;
      else acc.push({ name: key, value: tx.amount });
      return acc;
    }, []);

  return (
    <div className="charts-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: '1rem' }}>
      <div style={{ background: 'white', borderRadius: 12, border: '0.5px solid #e5e7eb', padding: '1.25rem' }}>
        <h2 style={{ fontSize: 14, fontWeight: 500, color: '#6b7280', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
          Prezentare Lunară
        </h2>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={barData}>
            <XAxis dataKey="month" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            <Bar dataKey="income" fill="#1D9E75" radius={[4, 4, 0, 0]} name="Venituri" />
            <Bar dataKey="expense" fill="#E24B4A" radius={[4, 4, 0, 0]} name="Cheltuieli" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div style={{ background: 'white', borderRadius: 12, border: '0.5px solid #e5e7eb', padding: '1.25rem' }}>
        <h2 style={{ fontSize: 14, fontWeight: 500, color: '#6b7280', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
          Cheltuieli pe Categorii
        </h2>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie data={categoryData} cx="50%" cy="50%" outerRadius={70} dataKey="value">
              {categoryData.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => `${value} RON`} />
            <Legend formatter={(value) => categoryLabels[value] || value} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .charts-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};

export default Charts;