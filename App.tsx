
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Terminal, User, Award, Briefcase, FileText, Mail, 
  Settings, LogOut, Github, Linkedin, Menu, X, Command, Target, GitBranch, Lock, Key, Shield,
  ChevronRight
} from 'lucide-react';
import { INITIAL_CERTIFICATIONS, INITIAL_PROJECTS, INITIAL_ARTICLES } from './constants';
import { Certification, Project, Article, ContactInquiry, AdminSettings } from './types';

// Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import JourneyPage from './pages/JourneyPage';
import FocusAreasPage from './pages/FocusAreasPage';
import CertificationsPage from './pages/CertificationsPage';
import ProjectsPage from './pages/ProjectsPage';
import ArticlesPage from './pages/ArticlesPage';
import ArticlePostPage from './pages/ArticlePostPage';
import ContactPage from './pages/ContactPage';
import AdminDashboard from './pages/AdminDashboard';

const App: React.FC = () => {
  const [certs, setCerts] = useState<Certification[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);
  const [adminSettings, setAdminSettings] = useState<AdminSettings>({
    password: 'Anmol123',
    authorizedEmails: ['anmol.yaseen@yahoo.com']
  });
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  useEffect(() => {
    const savedCerts = localStorage.getItem('certs');
    const savedProjects = localStorage.getItem('projects');
    const savedArticles = localStorage.getItem('articles');
    const savedInquiries = localStorage.getItem('inquiries');
    const savedAdmin = localStorage.getItem('adminSettings');

    setCerts(savedCerts ? JSON.parse(savedCerts) : INITIAL_CERTIFICATIONS);
    setProjects(savedProjects ? JSON.parse(savedProjects) : INITIAL_PROJECTS);
    setArticles(savedArticles ? JSON.parse(savedArticles) : INITIAL_ARTICLES);
    setInquiries(savedInquiries ? JSON.parse(savedInquiries) : []);
    if (savedAdmin) setAdminSettings(JSON.parse(savedAdmin));
  }, []);

  const saveToStore = (type: string, data: any) => {
    localStorage.setItem(type, JSON.stringify(data));
    if (type === 'certs') setCerts(data);
    if (type === 'projects') setProjects(data);
    if (type === 'articles') setArticles(data);
    if (type === 'inquiries') setInquiries(data);
    if (type === 'adminSettings') setAdminSettings(data);
  };

  const addInquiry = (inquiry: Omit<ContactInquiry, 'id' | 'date' | 'status'>) => {
    const newInquiry: ContactInquiry = {
      ...inquiry,
      id: Date.now().toString(),
      date: new Date().toLocaleString(),
      status: 'new'
    };
    const updated = [newInquiry, ...inquiries];
    saveToStore('inquiries', updated);
  };

  const handleLogin = (email: string, pass: string) => {
    if (adminSettings.authorizedEmails.includes(email) && pass === adminSettings.password) {
      setIsLoggedIn(true);
      setShowLoginModal(false);
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col font-sans">
        {/* Navigation */}
        <nav className="fixed w-full z-50 bg-[#0f172a]/80 backdrop-blur-md border-b border-slate-800 px-6 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-indigo-600 p-1.5 rounded-lg group-hover:bg-indigo-500 transition">
              <Terminal size={18} className="text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-100 font-mono text-xs sm:text-base">
              anmol_yaseen<span className="text-indigo-500">.dev</span>
            </span>
          </Link>
          
          <div className="hidden md:flex gap-6 items-center font-mono text-sm">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/journey">Journey</NavLink>
            <NavLink to="/focus">Focus</NavLink>
            <NavLink to="/certifications">Certs</NavLink>
            <NavLink to="/projects">Projects</NavLink>
            <NavLink to="/articles">Articles</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            
            <div className="h-4 w-px bg-slate-700 mx-2"></div>
            
            <button 
              onClick={() => {
                if(isLoggedIn) handleLogout();
                else setShowLoginModal(true);
              }} 
              className={`p-2 rounded-lg transition ${isLoggedIn ? 'text-indigo-400 bg-indigo-500/10' : 'text-slate-400 hover:text-slate-100'}`}
              title={isLoggedIn ? "Logout Admin" : "Login Admin"}
            >
              {isLoggedIn ? <LogOut size={18} /> : <Settings size={18} />}
            </button>
            
            {isLoggedIn && (
              <Link to="/admin" className="bg-indigo-600/10 text-indigo-400 border border-indigo-500/30 px-3 py-1.5 rounded hover:bg-indigo-600 hover:text-white transition flex items-center gap-2">
                <Command size={14} /> sudo admin
              </Link>
            )}
          </div>

          <button className="md:hidden text-slate-400" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="fixed inset-0 z-40 bg-[#0f172a] md:hidden pt-24 px-8 flex flex-col gap-6 text-xl font-mono">
            <Link to="/" onClick={() => setIsMenuOpen(false)}>cd ~/home</Link>
            <Link to="/about" onClick={() => setIsMenuOpen(false)}>cd ~/about</Link>
            <Link to="/journey" onClick={() => setIsMenuOpen(false)}>cd ~/journey</Link>
            <Link to="/focus" onClick={() => setIsMenuOpen(false)}>cd ~/focus</Link>
            <Link to="/certifications" onClick={() => setIsMenuOpen(false)}>cd ~/certs</Link>
            <Link to="/projects" onClick={() => setIsMenuOpen(false)}>cd ~/projects</Link>
            <Link to="/articles" onClick={() => setIsMenuOpen(false)}>cd ~/articles</Link>
            <Link to="/contact" onClick={() => setIsMenuOpen(false)}>cd ~/contact</Link>
            {isLoggedIn ? (
              <Link to="/admin" onClick={() => setIsMenuOpen(false)}>sudo ~/admin</Link>
            ) : (
              <button onClick={() => { setIsMenuOpen(false); setShowLoginModal(true); }} className="text-left">sudo ~/login</button>
            )}
          </div>
        )}

        {/* Login Modal */}
        {showLoginModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#020617]/90 backdrop-blur-sm p-6">
            <div className="w-full max-w-md bg-[#0f172a] border-2 border-slate-800 p-8 shadow-2xl animate-in zoom-in-95 duration-200">
              <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-3 text-indigo-400">
                  <Lock size={20} />
                  <span className="text-xs font-bold uppercase tracking-[0.2em]">Authentication_Required</span>
                </div>
                <button onClick={() => setShowLoginModal(false)} className="text-slate-500 hover:text-white transition">
                  <X size={20} />
                </button>
              </div>
              
              <LoginForm onLogin={handleLogin} />
            </div>
          </div>
        )}

        {/* Main Content */}
        <main className="flex-grow pt-24 pb-20">
          <Routes>
            <Route path="/" element={<HomePage certs={certs} articles={articles} />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/journey" element={<JourneyPage />} />
            <Route path="/focus" element={<FocusAreasPage />} />
            <Route path="/certifications" element={<CertificationsPage certs={certs} />} />
            <Route path="/projects" element={<ProjectsPage projects={projects} />} />
            <Route path="/articles" element={<ArticlesPage articles={articles} />} />
            <Route path="/articles/:id" element={<ArticlePostPage articles={articles} />} />
            <Route path="/contact" element={<ContactPage onSubmitInquiry={addInquiry} />} />
            <Route path="/admin" element={
              isLoggedIn ? (
                <AdminDashboard 
                  certs={certs} setCerts={(d) => saveToStore('certs', d)}
                  projects={projects} setProjects={(d) => saveToStore('projects', d)}
                  articles={articles} setArticles={(d) => saveToStore('articles', d)}
                  inquiries={inquiries} setInquiries={(d) => saveToStore('inquiries', d)}
                  adminSettings={adminSettings} setAdminSettings={(d) => saveToStore('adminSettings', d)}
                  onLogout={handleLogout}
                />
              ) : (
                <div className="flex flex-col items-center justify-center h-[60vh] font-mono px-6 text-center">
                  <div className="text-red-400 mb-2 font-bold animate-pulse">ERROR: ACCESS_DENIED (403)</div>
                  <h2 className="text-sm text-slate-500 uppercase tracking-widest mb-8">Unauthorized intrusion detected</h2>
                  <button onClick={() => setShowLoginModal(true)} className="bg-indigo-600 text-white font-bold px-8 py-3 rounded-none uppercase tracking-tighter hover:bg-indigo-700 transition">
                    Initiate Authentication
                  </button>
                </div>
              )
            } />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-800 bg-[#0f172a] text-slate-500 py-10 px-6 font-mono text-xs">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex gap-4">
              <a href="https://linkedin.com" target="_blank" className="hover:text-indigo-400 transition flex items-center gap-1"><Linkedin size={14}/> LinkedIn</a>
              <a href="https://github.com" target="_blank" className="hover:text-indigo-400 transition flex items-center gap-1"><Github size={14}/> GitHub</a>
            </div>
            <div>Built with React + Tailwind + Gemini API</div>
            <div>&copy; {new Date().getFullYear()} Anmol Yaseen v2.5.0</div>
          </div>
        </footer>
      </div>
    </Router>
  );
};

const NavLink: React.FC<{to: string, children: React.ReactNode}> = ({to, children}) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  return (
    <Link to={to} className={`transition-colors flex items-center gap-1 ${isActive ? 'text-indigo-400' : 'text-slate-400 hover:text-slate-100'}`}>
      <span className="text-slate-600">/</span>{children}
    </Link>
  );
};

const LoginForm: React.FC<{ onLogin: (email: string, pass: string) => boolean }> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = onLogin(email, password);
    if (!success) setError(true);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
          <User size={12} /> Identity_Identifier
        </label>
        <input 
          required 
          type="email" 
          value={email} 
          onChange={e => { setEmail(e.target.value); setError(false); }}
          className="w-full px-4 py-3 bg-slate-900 border border-slate-800 text-white text-sm focus:border-indigo-500 outline-none transition" 
          placeholder="admin@example.com"
        />
      </div>
      
      <div className="space-y-2">
        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
          <Key size={12} /> Access_Key
        </label>
        <input 
          required 
          type="password" 
          value={password} 
          onChange={e => { setPassword(e.target.value); setError(false); }}
          className="w-full px-4 py-3 bg-slate-900 border border-slate-800 text-white text-sm focus:border-indigo-500 outline-none transition" 
          placeholder="••••••••"
        />
      </div>

      {error && (
        <div className="text-[10px] text-red-500 font-bold uppercase tracking-widest border border-red-500/20 bg-red-500/5 p-2 text-center">
          Invalid_Credentials: ACCESS_REJECTED
        </div>
      )}

      <button type="submit" className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all group">
        Verify_And_Execute <ChevronRight size={16} className="group-hover:translate-x-1 transition" />
      </button>
    </form>
  );
};

export default App;
