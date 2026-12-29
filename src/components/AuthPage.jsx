import { useState } from 'react';
import { Anchor, ArrowRight } from 'lucide-react';
import { authApi } from '../api.js';

export default function AuthPage({ onAuth }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ fullName: '', email: '', password: '', role: 'OPERATOR' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const res =
        mode === 'login'
          ? await authApi.login({ email: form.email, password: form.password })
          : await authApi.register(form);
      localStorage.setItem('freight_token', res.token);
      localStorage.setItem('freight_user', JSON.stringify(res.user));
      onAuth(res.user, false);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Backend gateway unreachable. You can sign in using Demo Mode below to explore all 8 modules.'
      );
    } finally {
      setBusy(false);
    }
  };

  const enterDemo = () => {
    const demoUser = { id: 1, fullName: 'Nimal Perera', email: 'admin@freightflow.lk', role: 'ADMIN' };
    localStorage.setItem('freight_user', JSON.stringify(demoUser));
    onAuth(demoUser, true);
  };

  return (
    <div className="auth-shell">
      <section className="auth-hero">
        <div className="brand-mark">
          <span className="brand-icon"><Anchor size={20} /></span>
          FreightFlow
        </div>
        <div>
          <h1>Cloud-Native Freight &amp; Logistics Operations</h1>
          <p>
            Manage shipments, shipping line bookings, containers, freight rates, trade documents,
            and revenue analytics across a resilient Spring Cloud microservices architecture.
          </p>
          <div className="arch-pills">
            <span className="arch-pill">API Gateway</span>
            <span className="arch-pill">Eureka Registry</span>
            <span className="arch-pill">Config Server</span>
            <span className="arch-pill">Shipment Service · MySQL</span>
            <span className="arch-pill">Booking Service · MySQL</span>
            <span className="arch-pill">Document Service · MongoDB + S3</span>
          </div>
        </div>
        <div style={{ fontSize: '0.82rem', color: '#94a3b8' }}>
          AWS High-Availability Ready · EC2 · ALB · ASG · RDS · S3 · Route 53
        </div>
      </section>

      <section className="auth-panel">
        <div className="auth-card">
          <h2>{mode === 'login' ? 'Sign in' : 'Create account'}</h2>
          <p className="auth-subtitle">
            {mode === 'login'
              ? 'Access the freight management workspace'
              : 'Register a new user in the Booking Service'}
          </p>

          <div className="auth-tabs">
            <button
              type="button"
              className={`auth-tab ${mode === 'login' ? 'active' : ''}`}
              onClick={() => { setMode('login'); setError(''); }}
            >
              Login
            </button>
            <button
              type="button"
              className={`auth-tab ${mode === 'register' ? 'active' : ''}`}
              onClick={() => { setMode('register'); setError(''); }}
            >
              Register
            </button>
          </div>

          {error && <div className="banner error" style={{ marginBottom: 14 }}>{error}</div>}

          <form onSubmit={handleSubmit}>
            {mode === 'register' && (
              <div className="field">
                <label>Full Name</label>
                <input
                  required
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Nimal Perera"
                />
              </div>
            )}
            <div className="field">
              <label>Email Address</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@company.com"
              />
            </div>
            <div className="field">
              <label>Password</label>
              <input
                type="password"
                required
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
              />
            </div>
            {mode === 'register' && (
              <div className="field">
                <label>Role</label>
                <select
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                >
                  <option value="ADMIN">ADMIN</option>
                  <option value="OPERATOR">OPERATOR</option>
                  <option value="CUSTOMER">CUSTOMER</option>
                </select>
              </div>
            )}

            <button className="btn btn-primary" style={{ width: '100%', marginTop: 4 }} disabled={busy}>
              {busy ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
              <ArrowRight size={16} />
            </button>
          </form>

          <div style={{ marginTop: 18, paddingTop: 16, borderTop: '1px solid #e2e8f0', textAlign: 'center' }}>
            <button type="button" className="btn btn-secondary" style={{ width: '100%' }} onClick={enterDemo}>
              Explore in Demo Mode (No Backend Needed)
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
