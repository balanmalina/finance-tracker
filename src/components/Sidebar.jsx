const menuItems = [
  { key: 'dashboard', label: 'Dashboard', icon: '📊' },
  { key: 'transactions', label: 'Tranzacții', icon: '💳' },
  { key: 'charts', label: 'Grafice & Rapoarte', icon: '📈' },
  { key: 'budget', label: 'Buget & Obiective', icon: '🎯' },
  { key: 'settings', label: 'Setări', icon: '⚙️' },
];

const Sidebar = ({ activePage, setActivePage }) => {
  return (
    <div style={{
      width: 240, minHeight: '100vh', background: '#1a3a2a',
      display: 'flex', flexDirection: 'column',
      position: 'fixed', left: 0, top: 0, bottom: 0,
      zIndex: 100
    }}>
      <div style={{ padding: '2rem 1.5rem 1.5rem', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: '#2d6a4f', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>
            💰
          </div>
          <div>
            <p style={{ color: '#fff', fontWeight: 600, fontSize: 15 }}>FinanceApp</p>
            <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 11 }}>Finanțe Personale</p>
          </div>
        </div>
      </div>

      <nav style={{ flex: 1, padding: '1rem 0.75rem' }}>
        {menuItems.map(item => (
          <button
            key={item.key}
            onClick={() => setActivePage(item.key)}
            style={{
              width: '100%', display: 'flex', alignItems: 'center', gap: 12,
              padding: '10px 14px', borderRadius: 10, border: 'none',
              background: activePage === item.key ? 'rgba(255,255,255,0.12)' : 'transparent',
              color: activePage === item.key ? '#fff' : 'rgba(255,255,255,0.55)',
              fontSize: 14, cursor: 'pointer', marginBottom: 4,
              transition: 'all 0.15s', textAlign: 'left',
              borderLeft: activePage === item.key ? '3px solid #52b788' : '3px solid transparent'
            }}
          >
            <span style={{ fontSize: 18 }}>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;