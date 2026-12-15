import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bell,
  ChevronDown,
  CircleHelp,
  ContactRound,
  Download,
  LogOut,
  Moon,
  Pencil,
  ShieldCheck,
  Sun,
  Upload,
  UserRound,
  X,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

const DEFAULT_PROFILE = {
  fullName: 'Maya Anderson',
  studentId: 'STU-2025-0142',
  program: 'Bachelor of Computer Science',
  faculty: 'School of Technology',
  year: 'Year 3',
  email: 'maya.anderson@northbridge.edu',
  phone: '+1 (555) 014-8722',
  address: '42 College Avenue, Boston, MA',
  emergencyName: 'Olivia Anderson',
  emergencyRelation: 'Mother',
  emergencyPhone: '+1 (555) 013-4091',
  bloodType: 'O+',
  allergies: 'No known allergies',
  photo: '',
};

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('campus-theme') || 'light');
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('campus-profile');
    return saved ? { ...DEFAULT_PROFILE, ...JSON.parse(saved) } : DEFAULT_PROFILE;
  });
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(profile);
  const [notice, setNotice] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('campus-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('campus-profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    if (!notice) return undefined;
    const timeout = window.setTimeout(() => setNotice(''), 2800);
    return () => window.clearTimeout(timeout);
  }, [notice]);

  const initials = useMemo(
    () =>
      profile.fullName
        .split(' ')
        .map((name) => name[0])
        .slice(0, 2)
        .join('')
        .toUpperCase(),
    [profile.fullName],
  );

  const openEditor = () => {
    setDraft(profile);
    setEditing(true);
  };

  const saveProfile = (event) => {
    event.preventDefault();
    setProfile(draft);
    setEditing(false);
    setNotice('Profile updated successfully');
  };

  const handlePhoto = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setNotice('Please choose an image file');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setNotice('Image must be smaller than 2 MB');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (editing) {
        setDraft((current) => ({ ...current, photo: reader.result }));
        setNotice('Photo ready to save');
      } else {
        setProfile((current) => ({ ...current, photo: reader.result }));
        setNotice('Profile photo updated');
      }
    };
    reader.readAsDataURL(file);
  };

  const downloadCard = () => {
    const safeName = profile.fullName.replace(/[<>&"']/g, '');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="540" viewBox="0 0 900 540">
      <rect width="900" height="540" rx="28" fill="#214dca"/>
      <circle cx="760" cy="90" r="190" fill="#ffffff" opacity=".08"/>
      <text x="70" y="85" fill="#ffffff" font-family="Arial" font-size="28" font-weight="700">NORTHBRIDGE UNIVERSITY</text>
      <text x="70" y="132" fill="#ffffff" opacity=".7" font-family="Arial" font-size="16" letter-spacing="3">DIGITAL STUDENT ID</text>
      <rect x="70" y="185" width="190" height="230" rx="14" fill="#dbe5f7"/>
      <text x="165" y="315" text-anchor="middle" fill="#214dca" font-family="Arial" font-size="54" font-weight="700">${initials}</text>
      <text x="310" y="225" fill="#ffffff" opacity=".7" font-family="Arial" font-size="16">STUDENT</text>
      <text x="310" y="280" fill="#ffffff" font-family="Arial" font-size="40" font-weight="700">${safeName}</text>
      <text x="310" y="325" fill="#ffffff" opacity=".9" font-family="Arial" font-size="20">${profile.studentId}</text>
      <text x="310" y="385" fill="#ffffff" opacity=".7" font-family="Arial" font-size="15">PROGRAM</text>
      <text x="310" y="415" fill="#ffffff" font-family="Arial" font-size="20">${profile.program}</text>
      <text x="70" y="485" fill="#ffffff" opacity=".8" font-family="Arial" font-size="15">Valid until June 30, 2026  •  Verified student</text>
    </svg>`;
    const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `${profile.studentId}-digital-id.svg`;
    link.click();
    URL.revokeObjectURL(url);
    setNotice('Digital ID downloaded');
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="CampusCard home">
          <span className="brand-mark"><ContactRound size={22} /></span>
          <span>Campus<span>Card</span></span>
        </a>
        <nav className="nav" aria-label="Main navigation">
          <a className="active" href="#dashboard">Dashboard</a>
          <a href="#profile">My profile</a>
          <a href="#card">Digital ID</a>
          <a href="#support">Support</a>
        </nav>
        <div className="header-actions">
          <button
            className="icon-button"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            {theme === 'light' ? <Moon size={19} /> : <Sun size={19} />}
          </button>
          <button className="icon-button notification" aria-label="Notifications">
            <Bell size={19} />
            <span />
          </button>
          <div className="account-wrap">
            <button className="account" onClick={() => setMenuOpen(!menuOpen)}>
              <span className="mini-avatar">{initials}</span>
              <span className="account-name">{profile.fullName.split(' ')[0]}</span>
              <ChevronDown size={16} />
            </button>
            {menuOpen && (
              <div className="account-menu">
                <button onClick={() => { setAuthOpen(true); setAuthMode('login'); setMenuOpen(false); }}>
                  <UserRound size={16} /> Sign in
                </button>
                <button onClick={() => { setAuthOpen(true); setAuthMode('register'); setMenuOpen(false); }}>
                  <ContactRound size={16} /> Create account
                </button>
                <button onClick={() => setNotice('You are already signed in as a demo student')}>
                  <LogOut size={16} /> Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main id="dashboard">
        <section className="welcome">
          <div>
            <p className="eyebrow">STUDENT DASHBOARD</p>
            <h1>Welcome back, {profile.fullName.split(' ')[0]}!</h1>
            <p>Your digital student ID is active and ready to use.</p>
          </div>
          <button className="primary-button" onClick={downloadCard}>
            <Download size={18} /> Download ID
          </button>
        </section>

        <section className="dashboard-grid">
          <article className="card id-card" id="card">
            <div className="card-header">
              <div>
                <p className="eyebrow">DIGITAL STUDENT ID</p>
                <h2>Your Campus Card</h2>
              </div>
              <span className="status"><span /> ACTIVE</span>
            </div>
            <div className="id-preview">
              <div className="id-top">
                <div className="university">
                  <span className="university-mark">N</span>
                  <div><strong>NORTHBRIDGE</strong><small>UNIVERSITY</small></div>
                </div>
                <span className="id-year">2025—2026</span>
              </div>
              <div className="id-main">
                <div className="student-photo">
                  {profile.photo ? <img src={profile.photo} alt={profile.fullName} /> : <span>{initials}</span>}
                </div>
                <div className="student-details">
                  <p>STUDENT</p>
                  <h3>{profile.fullName}</h3>
                  <span>{profile.studentId}</span>
                  <dl>
                    <div><dt>Program</dt><dd>{profile.program}</dd></div>
                    <div><dt>Year</dt><dd>{profile.year}</dd></div>
                  </dl>
                </div>
                <div className="qr-wrap">
                  <QRCodeSVG value={`CAMPUSCARD:${profile.studentId}:${profile.fullName}`} size={76} />
                  <small>SCAN TO VERIFY</small>
                </div>
              </div>
              <div className="id-footer">
                <span><ShieldCheck size={14} /> Verified student</span>
                <span>Valid until Jun 30, 2026</span>
              </div>
            </div>
            <button className="text-button" onClick={downloadCard}><Download size={16} /> Download digital copy</button>
          </article>

          <article className="card profile-card" id="profile">
            <div className="card-header">
              <div>
                <p className="eyebrow">STUDENT PROFILE</p>
                <h2>Personal Details</h2>
              </div>
              <button className="outline-button" onClick={openEditor}><Pencil size={15} /> Edit profile</button>
            </div>
            <div className="profile-summary">
              <div className="profile-avatar">
                {profile.photo ? <img src={profile.photo} alt="" /> : initials}
                <button onClick={() => fileInputRef.current?.click()} aria-label="Upload profile photo"><Upload size={14} /></button>
              </div>
              <div>
                <h3>{profile.fullName}</h3>
                <p>{profile.program}</p>
                <span>{profile.studentId} · {profile.year}</span>
              </div>
            </div>
            <div className="details-grid">
              <Detail label="Email address" value={profile.email} />
              <Detail label="Phone number" value={profile.phone} />
              <Detail label="Faculty" value={profile.faculty} />
              <Detail label="Home address" value={profile.address} />
            </div>
            <div className="profile-note">
              <ShieldCheck size={18} />
              <div><strong>Profile verified</strong><p>Your details have been verified by the registrar.</p></div>
            </div>
          </article>

          <article className="card emergency-card">
            <div className="card-header">
              <div>
                <p className="eyebrow">EMERGENCY INFORMATION</p>
                <h2>Safety Contacts</h2>
              </div>
              <span className="safety-badge">SECURE</span>
            </div>
            <div className="emergency-contact">
              <span className="contact-icon"><UserRound size={20} /></span>
              <div><small>PRIMARY CONTACT</small><strong>{profile.emergencyName}</strong><p>{profile.emergencyRelation} · {profile.emergencyPhone}</p></div>
            </div>
            <div className="medical-grid">
              <div><small>BLOOD TYPE</small><strong>{profile.bloodType}</strong></div>
              <div><small>ALLERGIES</small><strong>{profile.allergies}</strong></div>
            </div>
            <p className="privacy-copy"><ShieldCheck size={15} /> This information is only visible to authorized campus staff.</p>
          </article>

          <article className="card access-card">
            <div className="card-header">
              <div>
                <p className="eyebrow">QUICK ACCESS</p>
                <h2>Campus Services</h2>
              </div>
            </div>
            <div className="service-grid">
              <button onClick={() => setNotice('Library pass opened')}><span>LIB</span><strong>Library</strong><small>Access pass</small></button>
              <button onClick={() => setNotice('Campus transit pass opened')}><span>BUS</span><strong>Transit</strong><small>Bus pass</small></button>
              <button onClick={() => setNotice('Student resources opened')}><span>RES</span><strong>Resources</strong><small>Study tools</small></button>
            </div>
          </article>
        </section>
      </main>

      <footer id="support">
        <span>© 2026 Northbridge University</span>
        <div><a href="#">Privacy</a><a href="#">Help center</a><a href="#">Contact support</a></div>
      </footer>

      <input ref={fileInputRef} type="file" accept="image/*" hidden onChange={handlePhoto} />

      {editing && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setEditing(false)}>
          <section className="modal" role="dialog" aria-modal="true" aria-labelledby="edit-title" onMouseDown={(event) => event.stopPropagation()}>
            <div className="modal-title">
              <div><p className="eyebrow">PROFILE SETTINGS</p><h2 id="edit-title">Edit student profile</h2></div>
              <button className="icon-button" onClick={() => setEditing(false)} aria-label="Close"><X size={19} /></button>
            </div>
            <form onSubmit={saveProfile}>
              <div className="photo-edit">
                <div className="profile-avatar large">
                  {draft.photo ? <img src={draft.photo} alt="" /> : initials}
                </div>
                <div><strong>Profile photo</strong><p>JPG, PNG or WebP. Maximum 2 MB.</p><button type="button" className="outline-button" onClick={() => fileInputRef.current?.click()}><Upload size={15} /> Upload image</button></div>
              </div>
              <div className="form-grid">
                <Field label="Full name" value={draft.fullName} onChange={(value) => setDraft({ ...draft, fullName: value })} />
                <Field label="Student ID" value={draft.studentId} onChange={(value) => setDraft({ ...draft, studentId: value })} />
                <Field label="Program" value={draft.program} onChange={(value) => setDraft({ ...draft, program: value })} />
                <Field label="Year" value={draft.year} onChange={(value) => setDraft({ ...draft, year: value })} />
                <Field label="Email" type="email" value={draft.email} onChange={(value) => setDraft({ ...draft, email: value })} />
                <Field label="Phone" value={draft.phone} onChange={(value) => setDraft({ ...draft, phone: value })} />
                <Field label="Emergency contact" value={draft.emergencyName} onChange={(value) => setDraft({ ...draft, emergencyName: value })} />
                <Field label="Emergency phone" value={draft.emergencyPhone} onChange={(value) => setDraft({ ...draft, emergencyPhone: value })} />
              </div>
              <div className="modal-actions">
                <button type="button" className="ghost-button" onClick={() => setEditing(false)}>Cancel</button>
                <button type="submit" className="primary-button">Save changes</button>
              </div>
            </form>
          </section>
        </div>
      )}

      {authOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setAuthOpen(false)}>
          <section className="modal auth-modal" role="dialog" aria-modal="true" onMouseDown={(event) => event.stopPropagation()}>
            <div className="modal-title">
              <div><p className="eyebrow">CAMPUSCARD</p><h2>{authMode === 'login' ? 'Welcome back' : 'Create your account'}</h2></div>
              <button className="icon-button" onClick={() => setAuthOpen(false)} aria-label="Close"><X size={19} /></button>
            </div>
            <form onSubmit={(event) => { event.preventDefault(); setAuthOpen(false); setNotice(authMode === 'login' ? 'Signed in successfully' : 'Account created successfully'); }}>
              {authMode === 'register' && <Field label="Full name" placeholder="Your name" required />}
              <Field label="University email" type="email" placeholder="you@university.edu" required />
              <Field label="Password" type="password" placeholder="At least 8 characters" required />
              {authMode === 'register' && <Field label="Student ID" placeholder="STU-2025-0000" required />}
              <button type="submit" className="primary-button auth-submit">{authMode === 'login' ? 'Sign in' : 'Create account'}</button>
            </form>
            <p className="auth-switch">
              {authMode === 'login' ? 'New to CampusCard?' : 'Already have an account?'}
              <button onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}>
                {authMode === 'login' ? 'Create account' : 'Sign in'}
              </button>
            </p>
          </section>
        </div>
      )}

      {notice && <div className="toast"><ShieldCheck size={18} /> {notice}</div>}
    </div>
  );
}

function Detail({ label, value }) {
  return <div className="detail"><small>{label}</small><strong>{value}</strong></div>;
}

function Field({ label, value, onChange, type = 'text', placeholder, required }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input type={type} value={value} placeholder={placeholder} required={required} onChange={(event) => onChange?.(event.target.value)} />
    </label>
  );
}

export default App;