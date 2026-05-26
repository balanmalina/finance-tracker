import ExportButton from './ExportButton';

const pageTitles = {
  dashboard: 'Dashboard',
  transactions: 'Tranzacții',
  charts: 'Grafice & Rapoarte',
  budget: 'Buget & Obiective',
  settings: 'Setări'
};

const TopBar = ({ activePage }) => {
  const today = new Date().toLocaleDateString('ro-RO', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  return (
    <div style={{
      height: 64, background: '#fff',
      borderBottom: '1px solid #e2e8f0',
      display: 'flex', alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 1.5rem 0 4rem',
      position: 'sticky', top: 0, zIndex: 50
    }}>
      <div>
        <h1 style={{ fontSize: 18, fontWeight: 600, color: '#1a1a2e' }}>
          {pageTitles[activePage]}
        </h1>
        <p style={{ fontSize: 12, color: '#94a3b8', marginTop: 1 }} className="topbar-date">{today}</p>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <ExportButton />
        <div style={{
          width: 36, height: 36, borderRadius: '50%',
          background: '#1a3a2a', display: 'flex',
          alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontSize: 14, fontWeight: 600
        }}>
          M
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .topbar-date { display: none; }
        }
      `}</style>
    </div>
  );
};

export default TopBar;