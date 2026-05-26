import { useFinance } from '../context/FinanceContext';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const categoryLabels = {
  food: 'Mancare',
  transport: 'Transport',
  salary: 'Salariu',
  entertainment: 'Divertisment',
  health: 'Sanatate',
  other: 'Altele'
};

const removeDiacritics = (str) => {
  if (!str) return '';
  return str
    .replace(/ă/g, 'a').replace(/Ă/g, 'A')
    .replace(/â/g, 'a').replace(/Â/g, 'A')
    .replace(/î/g, 'i').replace(/Î/g, 'I')
    .replace(/ș/g, 's').replace(/Ș/g, 'S')
    .replace(/ț/g, 't').replace(/Ț/g, 'T')
    .replace(/ş/g, 's').replace(/Ş/g, 'S')
    .replace(/ţ/g, 't').replace(/Ţ/g, 'T');
};

const ExportButton = () => {
  const { transactions, totalIncome, totalExpense, balance } = useFinance();

  const exportPDF = () => {
    const doc = new jsPDF();

    doc.setFillColor(26, 58, 42);
    doc.rect(0, 0, 210, 40, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.text('Finance Tracker', 14, 18);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Raport — ${new Date().toLocaleDateString('ro-RO')}`, 14, 28);

    doc.setTextColor(0, 0, 0);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text('Total Venituri:', 14, 52);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(45, 106, 79);
    doc.text(`${totalIncome.toLocaleString()} RON`, 80, 52);

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(0, 0, 0);
    doc.text('Total Cheltuieli:', 14, 62);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(226, 75, 74);
    doc.text(`${totalExpense.toLocaleString()} RON`, 80, 62);

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(0, 0, 0);
    doc.text('Sold:', 14, 72);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(26, 86, 219);
    doc.text(`${balance.toLocaleString()} RON`, 80, 72);

    autoTable(doc, {
      startY: 82,
      head: [['Data', 'Descriere', 'Categorie', 'Tip', 'Suma']],
      body: transactions.map(tx => [
        tx.date,
        removeDiacritics(tx.description),
        removeDiacritics(categoryLabels[tx.category.toLowerCase()] || tx.category),
        tx.type === 'income' ? 'Venit' : 'Cheltuiala',
        `${tx.type === 'income' ? '+' : '-'}${tx.amount.toLocaleString()} RON`
      ]),
      styles: { fontSize: 10, cellPadding: 6 },
      headStyles: { fillColor: [26, 58, 42], textColor: 255, fontStyle: 'bold' },
      alternateRowStyles: { fillColor: [248, 250, 252] },
      columnStyles: { 4: { halign: 'right' } }
    });

    doc.save('finance-tracker.pdf');
  };

  return (
    <button onClick={exportPDF} style={{
      display: 'flex', alignItems: 'center', gap: 6,
      fontSize: 13, padding: '7px 14px',
      borderRadius: 8, border: '1px solid #e2e8f0',
      background: '#fff', color: '#64748b',
      cursor: 'pointer'
    }}>
      📄 Exporta PDF
    </button>
  );
};

export default ExportButton;