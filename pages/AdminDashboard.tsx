
import React, { useState } from 'react';
import { 
  Plus, Edit, Trash2, LayoutDashboard, Briefcase, Award, 
  FileText, Mail, Settings, ChevronRight, X, Save, 
  Terminal as ShellIcon, Eye, Shield, HardDrive, Key, UserCheck, Lock, Share2, LogOut
} from 'lucide-react';
import { Certification, Project, Article, ContactInquiry, CMSView, AdminSettings } from '../types';

interface Props {
  certs: Certification[];
  setCerts: (c: Certification[]) => void;
  projects: Project[];
  setProjects: (p: Project[]) => void;
  articles: Article[];
  setArticles: (a: Article[]) => void;
  inquiries: ContactInquiry[];
  setInquiries: (i: ContactInquiry[]) => void;
  adminSettings: AdminSettings;
  setAdminSettings: (s: AdminSettings) => void;
  onLogout: () => void;
}

const AdminDashboard: React.FC<Props> = ({ 
  certs, setCerts, projects, setProjects, articles, setArticles, inquiries, setInquiries,
  adminSettings, setAdminSettings, onLogout
}) => {
  const [activeView, setActiveView] = useState<CMSView>('projects');
  const [editingItem, setEditingItem] = useState<any>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [newAuthEmail, setNewAuthEmail] = useState('');
  const [settingsStatus, setSettingsStatus] = useState<{msg: string, type: 'success' | 'error'} | null>(null);

  // CRUD Helpers
  const deleteItem = (id: string, type: CMSView) => {
    if (!window.confirm(`Confirm deletion of ${id}?`)) return;
    if (type === 'projects') setProjects(projects.filter(p => p.id !== id));
    if (type === 'certifications') setCerts(certs.filter(c => c.id !== id));
    if (type === 'articles') setArticles(articles.filter(a => a.id !== id));
    if (type === 'inquiries') setInquiries(inquiries.filter(i => i.id !== id));
  };

  const markAsRead = (id: string) => {
    setInquiries(inquiries.map(i => i.id === id ? { ...i, status: 'read' } : i));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    
    if (activeView === 'projects') {
      const newProject: Project = {
        id: editingItem?.id || `p${Date.now()}`,
        title: formData.get('title') as string,
        description: formData.get('description') as string,
        technologies: (formData.get('technologies') as string).split(',').map(s => s.trim()),
        outcomes: (formData.get('outcomes') as string).split('\n').filter(s => s.trim()),
        githubLink: formData.get('githubLink') as string,
      };
      if (isAdding) setProjects([newProject, ...projects]);
      else setProjects(projects.map(p => p.id === newProject.id ? newProject : p));
    } else if (activeView === 'certifications') {
      const newCert: Certification = {
        id: editingItem?.id || `c${Date.now()}`,
        title: formData.get('title') as string,
        institution: formData.get('institution') as string,
        date: formData.get('date') as string,
        skills: (formData.get('skills') as string).split(',').map(s => s.trim()),
        link: formData.get('link') as string,
      };
      if (isAdding) setCerts([newCert, ...certs]);
      else setCerts(certs.map(c => c.id === newCert.id ? newCert : c));
    } else if (activeView === 'articles') {
      const newArticle: Article = {
        id: editingItem?.id || `a${Date.now()}`,
        title: formData.get('title') as string,
        summary: formData.get('summary') as string,
        content: formData.get('content') as string,
        author: 'Anmol Yaseen',
        date: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
        tags: (formData.get('tags') as string).split(',').map(s => s.trim()),
      };
      if (isAdding) setArticles([newArticle, ...articles]);
      else setArticles(articles.map(a => a.id === newArticle.id ? newArticle : a));
    }

    setEditingItem(null);
    setIsAdding(false);
  };

  const updatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setSettingsStatus({ msg: 'Passwords do not match', type: 'error' });
      return;
    }
    if (newPassword.length < 6) {
      setSettingsStatus({ msg: 'Password too short (min 6)', type: 'error' });
      return;
    }
    setAdminSettings({ ...adminSettings, password: newPassword });
    setNewPassword('');
    setConfirmPassword('');
    setSettingsStatus({ msg: 'Password updated successfully', type: 'success' });
    setTimeout(() => setSettingsStatus(null), 3000);
  };

  const addAuthEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthEmail.includes('@')) return;
    if (adminSettings.authorizedEmails.includes(newAuthEmail)) return;
    setAdminSettings({
      ...adminSettings,
      authorizedEmails: [...adminSettings.authorizedEmails, newAuthEmail]
    });
    setNewAuthEmail('');
  };

  const removeAuthEmail = (email: string) => {
    if (adminSettings.authorizedEmails.length <= 1) return;
    setAdminSettings({
      ...adminSettings,
      authorizedEmails: adminSettings.authorizedEmails.filter(e => e !== email)
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-6 font-mono grid grid-cols-1 lg:grid-cols-4 gap-8">
      {/* Sidebar Navigation */}
      <aside className="lg:col-span-1 space-y-2">
        <div className="p-4 mb-6 border-2 border-slate-800 bg-slate-900/50 flex items-center gap-3">
          <Shield className="text-indigo-500" size={20} />
          <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">root@admin_dashboard</div>
        </div>
        
        <NavButton active={activeView === 'projects'} onClick={() => setActiveView('projects')} icon={<Briefcase size={16}/>} label="Projects" />
        <NavButton active={activeView === 'certifications'} onClick={() => setActiveView('certifications')} icon={<Award size={16}/>} label="Certifications" />
        <NavButton active={activeView === 'articles'} onClick={() => setActiveView('articles')} icon={<FileText size={16}/>} label="Articles" />
        <NavButton active={activeView === 'inquiries'} onClick={() => setActiveView('inquiries')} icon={<Mail size={16}/>} label="Inquiries" badge={inquiries.filter(i => i.status === 'new').length} />
        <NavButton active={activeView === 'settings'} onClick={() => setActiveView('settings')} icon={<Settings size={16}/>} label="Settings" />
        
        <div className="pt-4 mt-4 border-t border-slate-800">
           <button 
             onClick={onLogout}
             className="w-full p-4 flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-red-500 hover:bg-red-500/10 transition-colors"
           >
             <LogOut size={16} /> Logout
           </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="lg:col-span-3 space-y-6">
        <div className="flex justify-between items-end border-b border-slate-800 pb-4">
          <div>
            <div className="text-[10px] text-indigo-500 font-bold uppercase tracking-[0.3em]">Module: {activeView.toUpperCase()}</div>
            <h1 className="text-2xl font-bold text-slate-100">Managing_{activeView}.bin</h1>
          </div>
          {['projects', 'certifications', 'articles'].includes(activeView) && !editingItem && !isAdding && (
            <button 
              onClick={() => setIsAdding(true)}
              className="bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] font-bold px-4 py-2 uppercase tracking-widest flex items-center gap-2"
            >
              <Plus size={14} /> append_node
            </button>
          )}
        </div>

        {/* Edit/Add Form */}
        {(editingItem || isAdding) && (
          <div className="bg-slate-900 border-2 border-indigo-500/50 p-8 shadow-2xl animate-in slide-in-from-top-4 duration-300">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xs font-bold text-indigo-400 uppercase tracking-[0.2em]">{isAdding ? 'Initialize_New_Record' : 'Modify_Existing_Record'}</h2>
              <button onClick={() => {setEditingItem(null); setIsAdding(false);}} className="text-slate-500 hover:text-white"><X size={20}/></button>
            </div>
            
            <form onSubmit={handleSave} className="space-y-6">
              {activeView === 'projects' && (
                <>
                  <Input label="Title" name="title" defaultValue={editingItem?.title} />
                  <TextArea label="Description" name="description" defaultValue={editingItem?.description} />
                  <Input label="Technologies (comma separated)" name="technologies" defaultValue={editingItem?.technologies?.join(', ')} />
                  <TextArea label="Outcomes (one per line)" name="outcomes" defaultValue={editingItem?.outcomes?.join('\n')} />
                  <Input label="GitHub Link" name="githubLink" defaultValue={editingItem?.githubLink} />
                </>
              )}
              {activeView === 'certifications' && (
                <>
                  <Input label="Title" name="title" defaultValue={editingItem?.title} />
                  <Input label="Institution" name="institution" defaultValue={editingItem?.institution} />
                  <Input label="Date" name="date" defaultValue={editingItem?.date} />
                  <Input label="Skills (comma separated)" name="skills" defaultValue={editingItem?.skills?.join(', ')} />
                  <Input label="Verification Link" name="link" defaultValue={editingItem?.link} />
                </>
              )}
              {activeView === 'articles' && (
                <>
                  <Input label="Title" name="title" defaultValue={editingItem?.title} />
                  <TextArea label="Summary" name="summary" defaultValue={editingItem?.summary} />
                  <TextArea label="Content (Rich Text Placeholder)" name="content" rows={10} defaultValue={editingItem?.content} />
                  <Input label="Tags (comma separated)" name="tags" defaultValue={editingItem?.tags?.join(', ')} />
                </>
              )}
              
              <button type="submit" className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-black uppercase tracking-widest flex items-center justify-center gap-2">
                <Save size={16} /> commit_changes
              </button>
            </form>
          </div>
        )}

        {/* Data List View */}
        {!editingItem && !isAdding && (
          <div className="space-y-4">
            {activeView === 'projects' && projects.map(p => (
              <DataRow key={p.id} id={p.id} title={p.title} subtitle={p.technologies.join(' | ')} onEdit={() => setEditingItem(p)} onDelete={() => deleteItem(p.id, 'projects')} />
            ))}
            {activeView === 'certifications' && certs.map(c => (
              <DataRow key={c.id} id={c.id} title={c.title} subtitle={c.institution} onEdit={() => setEditingItem(c)} onDelete={() => deleteItem(c.id, 'certifications')} />
            ))}
            {activeView === 'articles' && articles.map(a => (
              <DataRow key={a.id} id={a.id} title={a.title} subtitle={a.date} onEdit={() => setEditingItem(a)} onDelete={() => deleteItem(a.id, 'articles')} />
            ))}
            
            {activeView === 'inquiries' && (
              <div className="space-y-4">
                {inquiries.length === 0 ? (
                  <div className="p-12 text-center text-slate-600 italic border border-dashed border-slate-800">Buffer is empty. No incoming packets.</div>
                ) : inquiries.map(i => (
                  <div key={i.id} className={`p-6 border-2 ${i.status === 'new' ? 'border-indigo-500/50 bg-indigo-500/5' : 'border-slate-800 bg-slate-900/30'} space-y-4`}>
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">{i.date}</div>
                        <h3 className="font-bold text-slate-100">{i.name} ({i.email})</h3>
                      </div>
                      <div className="flex gap-2">
                        {i.status === 'new' && (
                          <button onClick={() => markAsRead(i.id)} className="p-2 text-indigo-400 hover:bg-indigo-500/10 rounded" title="Mark as Read"><Eye size={18}/></button>
                        )}
                        <button onClick={() => deleteItem(i.id, 'inquiries')} className="p-2 text-red-400 hover:bg-red-500/10 rounded"><Trash2 size={18}/></button>
                      </div>
                    </div>
                    <p className="text-sm text-slate-400 border-l border-slate-700 pl-4">{i.message}</p>
                  </div>
                ))}
              </div>
            )}

            {activeView === 'settings' && (
              <div className="space-y-8 pb-12">
                {/* Status message */}
                {settingsStatus && (
                  <div className={`p-4 border text-xs font-bold uppercase tracking-widest ${settingsStatus.type === 'success' ? 'bg-green-500/10 border-green-500/50 text-green-400' : 'bg-red-500/10 border-red-500/50 text-red-400'}`}>
                    {settingsStatus.msg}
                  </div>
                )}

                {/* Password Change Section */}
                <section className="p-8 border-2 border-slate-800 bg-slate-900/30">
                  <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                    <Key size={16} /> Admin_Security_Management
                  </h3>
                  <form onSubmit={updatePassword} className="space-y-4 max-w-md">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-500 uppercase">New_Password</label>
                      <input 
                        type="password" 
                        value={newPassword} 
                        onChange={e => setNewPassword(e.target.value)}
                        className="w-full px-4 py-3 bg-slate-800 border border-slate-700 text-white text-sm focus:border-indigo-500 outline-none transition" 
                        placeholder="••••••••"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-500 uppercase">Confirm_New_Password</label>
                      <input 
                        type="password" 
                        value={confirmPassword} 
                        onChange={e => setConfirmPassword(e.target.value)}
                        className="w-full px-4 py-3 bg-slate-800 border border-slate-700 text-white text-sm focus:border-indigo-500 outline-none transition" 
                        placeholder="••••••••"
                      />
                    </div>
                    <button type="submit" className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold uppercase tracking-widest transition-all">
                      Update_Global_Password
                    </button>
                  </form>
                </section>

                {/* Sharing / Authorized Emails Section */}
                <section className="p-8 border-2 border-slate-800 bg-slate-900/30">
                  <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                    <Share2 size={16} /> Admin_Access_Sharing
                  </h3>
                  <div className="space-y-6">
                    <p className="text-[11px] text-slate-500 leading-relaxed max-w-lg italic">
                      Authorizing an email allows that user to log in using the global access key.
                    </p>
                    
                    <form onSubmit={addAuthEmail} className="flex gap-2 max-w-md">
                      <input 
                        type="email" 
                        value={newAuthEmail} 
                        onChange={e => setNewAuthEmail(e.target.value)}
                        className="flex-grow px-4 py-2 bg-slate-800 border border-slate-700 text-white text-sm focus:border-indigo-500 outline-none transition" 
                        placeholder="new.admin@example.com"
                      />
                      <button type="submit" className="bg-slate-700 hover:bg-indigo-600 text-white p-2 transition">
                        <Plus size={20} />
                      </button>
                    </form>

                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Authorized_Identities</label>
                      <div className="grid grid-cols-1 gap-2">
                        {adminSettings.authorizedEmails.map(email => (
                          <div key={email} className="flex justify-between items-center p-3 bg-slate-900 border border-slate-800 group">
                            <span className="text-sm font-bold text-slate-200">{email}</span>
                            {adminSettings.authorizedEmails.length > 1 && (
                              <button 
                                onClick={() => removeAuthEmail(email)}
                                className="text-slate-600 hover:text-red-500 transition-colors p-1"
                              >
                                <Trash2 size={16} />
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>

                <section className="p-8 border-2 border-slate-800 bg-slate-900/30">
                  <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                    <UserCheck size={16} /> System_Identity_Info
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-4 bg-slate-900 border border-slate-800">
                      <div>
                        <div className="text-[10px] text-slate-500 uppercase tracking-widest">Active_Session</div>
                        <div className="text-sm font-bold text-slate-200">Anmol Yaseen (Super_Admin)</div>
                      </div>
                      <span className="text-[9px] px-2 py-0.5 bg-green-500/20 text-green-400 border border-green-500/30 font-bold uppercase tracking-tighter">Verified</span>
                    </div>
                  </div>
                </section>

                <div className="p-4 bg-indigo-500/5 border border-indigo-500/20 text-[10px] text-indigo-400 leading-relaxed italic">
                  * Note: Changes to password and authorized emails are saved to local persistent storage. Ensure global access keys are shared securely.
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

const NavButton: React.FC<{ active: boolean, onClick: () => void, icon: React.ReactNode, label: string, badge?: number }> = ({ active, onClick, icon, label, badge }) => (
  <button 
    onClick={onClick}
    className={`w-full p-4 flex items-center justify-between text-xs font-bold uppercase tracking-widest transition-all border-l-4 ${active ? 'border-indigo-600 bg-indigo-600/10 text-white' : 'border-transparent text-slate-500 hover:text-slate-300 hover:bg-slate-900'}`}
  >
    <div className="flex items-center gap-3">
      {icon} {label}
    </div>
    {badge !== undefined && badge > 0 && (
      <span className="bg-indigo-600 text-white px-1.5 rounded-sm text-[10px]">{badge}</span>
    )}
  </button>
);

const DataRow: React.FC<{ id: string, title: string, subtitle: string, onEdit: () => void, onDelete: () => void }> = ({ id, title, subtitle, onEdit, onDelete }) => (
  <div className="p-4 bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 group">
    <div>
      <div className="text-[9px] text-slate-600 font-bold uppercase tracking-widest mb-1">ID: {id}</div>
      <h3 className="text-sm font-bold text-slate-200 group-hover:text-indigo-400 transition-colors">{title}</h3>
      <div className="text-[10px] text-slate-500 mt-1">{subtitle}</div>
    </div>
    <div className="flex gap-2 w-full sm:w-auto">
      <button onClick={onEdit} className="flex-1 sm:flex-none p-2 bg-slate-800 hover:bg-indigo-600 text-slate-400 hover:text-white transition rounded flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-tighter">
        <Edit size={14}/> MOD
      </button>
      <button onClick={onDelete} className="flex-1 sm:flex-none p-2 bg-slate-800 hover:bg-red-600 text-slate-400 hover:text-white transition rounded flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-tighter">
        <Trash2 size={14}/> RM
      </button>
    </div>
  </div>
);

const Input: React.FC<{ label: string, name: string, defaultValue?: string, type?: string }> = ({ label, name, defaultValue, type = 'text' }) => (
  <div className="space-y-2">
    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{label}</label>
    <input required name={name} type={type} defaultValue={defaultValue} className="w-full px-4 py-3 bg-slate-800 border border-slate-700 text-slate-100 text-sm focus:border-indigo-500 outline-none transition" />
  </div>
);

const TextArea: React.FC<{ label: string, name: string, defaultValue?: string, rows?: number }> = ({ label, name, defaultValue, rows = 4 }) => (
  <div className="space-y-2">
    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{label}</label>
    <textarea required name={name} rows={rows} defaultValue={defaultValue} className="w-full px-4 py-3 bg-slate-800 border border-slate-700 text-slate-100 text-sm focus:border-indigo-500 outline-none transition" />
  </div>
);

export default AdminDashboard;
