import { createContext, useContext, useState } from 'react';

const FinanceContext = createContext();

export const useFinance = () => useContext(FinanceContext);

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([
    { id: 1, description: 'Salariu', amount: 3000, type: 'income', category: 'salary', date: '2026-05-01' },
    { id: 2, description: 'Cumpărături', amount: 150, type: 'expense', category: 'food', date: '2026-05-03' },
    { id: 3, description: 'Abonament transport', amount: 50, type: 'expense', category: 'transport', date: '2026-05-05' },
    { id: 4, description: 'Consultație doctor', amount: 200, type: 'expense', category: 'health', date: '2026-05-10' },
  ]);

  const addTransaction = (transaction) => {
    setTransactions(prev => [...prev, { ...transaction, id: Date.now() }]);
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  return (
    <FinanceContext.Provider value={{
      transactions,
      addTransaction,
      deleteTransaction,
      totalIncome,
      totalExpense,
      balance
    }}>
      {children}
    </FinanceContext.Provider>
  );
};