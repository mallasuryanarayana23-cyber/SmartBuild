import React, { useState, useEffect } from 'react';
import { auth } from './firebase';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from 'firebase/auth';
import {
  LayoutDashboard, LogOut, FileText, Settings, User,
  Eye, EyeOff, Globe, Sparkles, Dna, Copy, Check,
  IndianRupee, MapPin, Compass
} from 'lucide-react';

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authMode, setAuthMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [authError, setAuthError] = useState('');

  // Planner form
  const [form, setForm] = useState({
    size: '1200', budget: '50', location: 'Bangalore',
    floors: 'G+1', direction: 'North', type: 'Standard', family: '4'
  });
  const [generating, setGenerating] = useState(false);
  const [report, setReport] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return unsub;
  }, []);

  const handleAuth = async (e) => {
    e.preventDefault();
    setAuthError('');
    try {
      if (authMode === 'login') {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
    } catch (err) {
      setAuthError(err.message.replace('Firebase: ', ''));
    }
  };

  const generate = () => {
    setGenerating(true);
    setTimeout(() => {
      const area = parseInt(form.size) * 1.6;
      const cost = Math.round((parseInt(form.budget) * 100000) / area);
      setReport({
        area,
        bhk: parseInt(form.family) > 4 ? '4BHK' : '3BHK',
        cost,
        prompt: `Premium 4K architectural render of a ${form.floors} ${form.type} house in ${form.location}. ${form.direction}-facing, ${form.size} sq ft plot. Modern Indian contemporary facade with warm lighting, glass balcony, and lush landscaping.`,
        vastu: { entrance: form.direction, kitchen: 'South-East', master: 'South-West' }
      });
      setGenerating(false);
    }, 1500);
  };

  // Loading screen
  if (loading) {
    return (
      <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#05080f' }}>
        <Dna size={48} color="#fbbf24" style={{ animation: 'spin 1s linear infinite' }} />
      </div>
    );
  }

  // LOGIN / SIGNUP SCREEN — split screen
  if (!user) {
    return (
      <div className="auth-wrapper">
        {/* LEFT: Image side */}
        <div className="auth-image-side">
          <div className="auth-image-overlay" />
          <div className="auth-image-content">
            <h1>Find Your<br />Sweet Home</h1>
            <p>Visiting your dream property is now just a few clicks away — fast, easy, reliable.</p>
            <div style={{ display: 'flex', gap: '8px', marginTop: '2rem' }}>
              <div style={{ width: '22px', height: '4px', background: '#fff', borderRadius: '2px' }} />
              <div style={{ width: '8px', height: '4px', background: 'rgba(255,255,255,0.4)', borderRadius: '2px' }} />
              <div style={{ width: '8px', height: '4px', background: 'rgba(255,255,255,0.4)', borderRadius: '2px' }} />
            </div>
          </div>
        </div>

        {/* RIGHT: Form side */}
        <div className="auth-form-side">
          <div className="auth-form-container">
            <h2 className="auth-title">
              {authMode === 'login' ? 'Welcome Back to Realnest!' : 'Create Your Account'}
            </h2>
            <p className="auth-subtitle">
              {authMode === 'login' ? 'Sign in your account' : 'Register to get started'}
            </p>

            <form onSubmit={handleAuth}>
              <label className="field-label">Your Email</label>
              <input
                className="auth-input"
                type="email"
                placeholder="info.madhu786@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <label className="field-label">Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  className="auth-input"
                  type={showPass ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8' }}
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {authMode === 'login' && (
                <div className="auth-options">
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: '#475569', fontSize: '0.9rem' }}>
                    <input type="checkbox" style={{ accentColor: '#1e293b' }} /> Remember Me
                  </label>
                  <span style={{ color: '#94a3b8', cursor: 'pointer', fontSize: '0.9rem' }}>Forgot Password?</span>
                </div>
              )}

              {authError && (
                <p style={{ color: '#ef4444', fontSize: '0.82rem', marginBottom: '1rem' }}>{authError}</p>
              )}

              <button className="login-btn" type="submit">
                {authMode === 'login' ? 'Login' : 'Register'}
              </button>
            </form>

            <div className="separator"><span>Instan Login</span></div>

            <div className="social-btns">
              <button className="social-btn">
                <Globe size={18} color="#4285F4" /> Continue with Google
              </button>
              <button className="social-btn">
                <Globe size={18} color="#1877f2" /> Continue with Facebook
              </button>
            </div>

            <p className="auth-footer">
              {authMode === 'login' ? "Don't have any account? " : 'Already registered? '}
              <span onClick={() => { setAuthMode(authMode === 'login' ? 'signup' : 'login'); setAuthError(''); }}>
                {authMode === 'login' ? 'Register' : 'Login'}
              </span>
            </p>
          </div>
        </div>
      </div>
    );
  }

  // DASHBOARD
  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.3rem', fontWeight: '700' }}>
            SmartBuild <span style={{ color: '#fbbf24' }}>AI</span>
          </h2>
          <p style={{ fontSize: '0.75rem', color: '#475569', marginTop: '4px' }}>{user.email}</p>
        </div>

        <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
          <div className="nav-item active"><LayoutDashboard size={18} /> <span>Dashboard</span></div>
          <div className="nav-item"><FileText size={18} /> <span>Proposals</span></div>
          <div className="nav-item"><MapPin size={18} /> <span>Projects</span></div>
          <div className="nav-item"><User size={18} /> <span>Client</span></div>
          <div className="nav-item"><Settings size={18} /> <span>Settings</span></div>
        </nav>

        <div
          className="nav-item"
          onClick={() => signOut(auth)}
          style={{ color: '#ef4444', marginTop: 'auto', cursor: 'pointer' }}
        >
          <LogOut size={18} /> <span>Sign Out</span>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <div style={{ marginBottom: '2.5rem' }}>
          <h1 style={{ fontSize: '1.8rem', fontWeight: '700' }}>Construction Planner</h1>
          <p style={{ color: '#64748b', marginTop: '0.3rem' }}>Generate your smart architectural blueprint</p>
        </div>

        <div className="dual-pane">
          {/* LEFT: Input form */}
          <section className="card">
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Blueprint Parameters</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              <div>
                <label className="section-label">Plot Size (sq ft)</label>
                <input className="input-field-dark" type="number" value={form.size}
                  onChange={(e) => setForm({ ...form, size: e.target.value })} />
              </div>
              <div>
                <label className="section-label">Budget (₹ Lakhs)</label>
                <input className="input-field-dark" type="number" value={form.budget}
                  onChange={(e) => setForm({ ...form, budget: e.target.value })} />
              </div>
              <div>
                <label className="section-label">Location</label>
                <input className="input-field-dark" type="text" value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label className="section-label">Facing</label>
                  <select className="input-field-dark" value={form.direction}
                    onChange={(e) => setForm({ ...form, direction: e.target.value })}>
                    <option>North</option><option>East</option>
                    <option>West</option><option>South</option>
                    <option>North-East</option><option>North-West</option>
                  </select>
                </div>
                <div>
                  <label className="section-label">Type</label>
                  <select className="input-field-dark" value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}>
                    <option>Budget</option><option>Standard</option><option>Luxury</option>
                  </select>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label className="section-label">Floors</label>
                  <select className="input-field-dark" value={form.floors}
                    onChange={(e) => setForm({ ...form, floors: e.target.value })}>
                    <option>Ground Only</option><option>G+1</option>
                    <option>G+2</option><option>G+3</option>
                  </select>
                </div>
                <div>
                  <label className="section-label">Family Size</label>
                  <input className="input-field-dark" type="number" value={form.family}
                    onChange={(e) => setForm({ ...form, family: e.target.value })} />
                </div>
              </div>

              <button
                onClick={generate}
                disabled={generating}
                style={{
                  marginTop: '0.5rem', padding: '1rem', borderRadius: '10px', border: 'none',
                  background: generating ? '#374151' : '#fbbf24', color: '#000',
                  fontWeight: '700', fontSize: '1rem', cursor: generating ? 'not-allowed' : 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
                }}
              >
                {generating
                  ? <><Dna size={18} style={{ animation: 'spin 1s linear infinite' }} /> Analyzing...</>
                  : <><Sparkles size={18} /> Generate Smart Plan</>
                }
              </button>
            </div>
          </section>

          {/* RIGHT: Report output */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {report ? (
              <>
                {/* Summary */}
                <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <p className="section-label">Built-Up Area</p>
                    <p style={{ fontSize: '2.2rem', fontWeight: '700', marginTop: '4px' }}>{report.area} <span style={{ fontSize: '1rem', color: '#64748b' }}>sq ft</span></p>
                    <p style={{ color: '#fbbf24', fontWeight: '600' }}>{report.bhk} Configuration</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p className="section-label">Unit Cost</p>
                    <p style={{ fontSize: '1.5rem', fontWeight: '700', marginTop: '4px' }}>₹{report.cost}</p>
                    <p style={{ color: '#64748b', fontSize: '0.8rem' }}>per sq ft</p>
                  </div>
                </div>

                {/* Vastu */}
                <div className="card">
                  <p className="section-label" style={{ marginBottom: '1rem' }}>Vastu Shastra Layout</p>
                  <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    {Object.entries(report.vastu).map(([k, v]) => (
                      <div key={k} style={{ background: 'rgba(251,191,36,0.08)', border: '1px solid rgba(251,191,36,0.2)', padding: '0.6rem 1rem', borderRadius: '8px' }}>
                        <p style={{ fontSize: '0.7rem', color: '#fbbf24', textTransform: 'uppercase', letterSpacing: '1px' }}>{k}</p>
                        <p style={{ fontWeight: '600', marginTop: '2px' }}>{v}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* AI Prompt */}
                <div className="card" style={{ background: 'linear-gradient(135deg, rgba(251,191,36,0.07), transparent)', borderColor: 'rgba(251,191,36,0.2)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <p className="section-label">AI Render Prompt</p>
                    <button
                      onClick={() => { navigator.clipboard.writeText(report.prompt); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
                      style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '0.4rem 0.8rem', borderRadius: '6px', color: '#cbd5e1', cursor: 'pointer', fontSize: '0.82rem' }}
                    >
                      {copied ? <><Check size={14} /> Copied!</> : <><Copy size={14} /> Copy Prompt</>}
                    </button>
                  </div>
                  <p style={{ fontStyle: 'italic', color: '#94a3b8', lineHeight: '1.7', fontSize: '0.9rem' }}>{report.prompt}</p>
                </div>
              </>
            ) : (
              <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', minHeight: '400px', borderStyle: 'dashed', borderColor: 'rgba(255,255,255,0.1)' }}>
                <Sparkles size={40} color="#fbbf24" style={{ opacity: 0.3 }} />
                <h4 style={{ color: '#64748b', marginTop: '1rem' }}>No Plan Generated Yet</h4>
                <p style={{ color: '#475569', fontSize: '0.85rem', marginTop: '0.5rem', maxWidth: '250px' }}>Fill in the parameters on the left and click "Generate Smart Plan"</p>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
