import { useState } from 'react';

const SettingsPage = () => {
  const [name, setName] = useState('Malina');
  const [currency, setCurrency] = useState('RON');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div>
      <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e2e8f0', padding: '1.5rem', marginBottom: 20 }}>
        <h2 style={{ fontSize: 16, fontWeight: 600, color: '#1a1a2e', marginBottom: '1.5rem' }}>
          Profil
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
          <div>
            <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>Nume</label>
            <input value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div>
            <label style={{ fontSize: 13, color: '#64748b', display: 'block', marginBottom: 6 }}>Monedă</label>
            <select value={currency} onChange={e => setCurrency(e.target.value)}>
              <option value="RON">RON - Leu Românesc</option>
              <option value="EUR">EUR - Euro</option>
              <option value="USD">USD - Dolar American</option>
            </select>
          </div>
        </div>
      </div>

      <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e2e8f0', padding: '1.5rem', marginBottom: 20 }}>
        <h2 style={{ fontSize: 16, fontWeight: 600, color: '#1a1a2e', marginBottom: '1.5rem' }}>
          Despre Aplicație
        </h2>
        <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.6 }}>
          Finance Tracker v1.0 — Aplicație personală de gestionare a finanțelor.
        </p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 20 }}>
        <button
          onClick={handleSave}
          style={{
            padding: '10px 28px', borderRadius: 8, border: 'none',
            background: saved ? '#2d6a4f' : '#1a3a2a',
            color: '#fff', fontWeight: 600, fontSize: 14, cursor: 'pointer'
          }}
        >
          {saved ? '✅ Salvat!' : 'Salvează'}
        </button>
      </div>
    </div>
  );
};

export default SettingsPage;