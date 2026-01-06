
import React, { useState } from 'react';
import { Mail, Send, MapPin, Upload, CheckCircle, Terminal as ShellIcon, ChevronRight } from 'lucide-react';

interface Props {
  onSubmitInquiry: (inquiry: { name: string; email: string; message: string }) => void;
}

const ContactPage: React.FC<Props> = ({ onSubmitInquiry }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitInquiry(formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 font-mono">
      <div className="mb-20">
        <div className="text-xs text-indigo-500 mb-2 uppercase tracking-[0.3em] font-bold">~/network/sockets</div>
        <h1 className="text-5xl font-bold mb-6 tracking-tighter text-slate-100 italic uppercase">Open_Connection.sh</h1>
        <p className="text-slate-400 max-w-xl text-sm leading-relaxed border-l-2 border-slate-800 pl-8">
          Listening on port 8080. Send a payload to initiate collaboration or discuss AI implementation strategies.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div className="space-y-12">
          <div className="space-y-8">
            <ContactInfo 
              icon={<Mail className="text-indigo-500" size={20} />} 
              label="SMTP" 
              value="anmol.yaseen@dev.local"
            />
            <ContactInfo 
              icon={<MapPin className="text-indigo-500" size={20} />} 
              label="GEO_LOC" 
              value="Islamabad, PK (Global Remote)"
            />
          </div>

          <div className="p-8 bg-slate-900/30 border border-slate-800 rounded-lg">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Social_Graph</h3>
            <div className="flex gap-6">
              <a href="#" className="text-slate-400 hover:text-white transition flex items-center gap-2 text-sm italic underline decoration-indigo-500/30 underline-offset-8 font-bold tracking-tighter">
                LinkedIn
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition flex items-center gap-2 text-sm italic underline decoration-indigo-500/30 underline-offset-8 font-bold tracking-tighter">
                GitHub
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition flex items-center gap-2 text-sm italic underline decoration-indigo-500/30 underline-offset-8 font-bold tracking-tighter">
                Twitter
              </a>
            </div>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500/20 to-slate-800 opacity-20 blur group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative bg-[#020617] border-2 border-slate-800 p-10 shadow-2xl">
            {submitted ? (
              <div className="text-center py-20 animate-in fade-in zoom-in duration-500">
                <div className="bg-indigo-500/10 text-indigo-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle size={32} />
                </div>
                <h2 className="text-2xl font-bold mb-2 text-white">ACK RECEIVED</h2>
                <p className="text-slate-500 text-xs mb-8">Packet successfully delivered to destination buffer.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="text-indigo-400 text-xs font-bold hover:underline"
                >
                  [ Re-run Connection ]
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-indigo-500 text-xs font-bold">
                    <ShellIcon size={14} /> REQUEST_PAYLOAD
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-600 uppercase">IDENTIFIER</label>
                      <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 bg-slate-900 border border-slate-800 text-slate-300 text-sm focus:border-indigo-500 outline-none transition" placeholder="Your Name" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-600 uppercase">RETURN_ADDR</label>
                      <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 bg-slate-900 border border-slate-800 text-slate-300 text-sm focus:border-indigo-500 outline-none transition" placeholder="email@example.com" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-600 uppercase">BUFFER_CONTENT</label>
                    <textarea required rows={5} value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} className="w-full px-4 py-3 bg-slate-900 border border-slate-800 text-slate-300 text-sm focus:border-indigo-500 outline-none transition" placeholder="Enter message payload..."></textarea>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-600 uppercase">ATTACH_FILE.sh</label>
                    <div className="relative group cursor-pointer border-2 border-dashed border-slate-800 hover:border-indigo-500/50 transition p-4">
                      <input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
                      <div className="flex items-center justify-center gap-3 text-slate-600 group-hover:text-indigo-400">
                        <Upload size={16} />
                        <span className="text-[10px] uppercase font-bold tracking-widest">Upload Binary</span>
                      </div>
                    </div>
                  </div>
                </div>

                <button type="submit" className="w-full py-4 bg-white text-black text-xs font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-indigo-600 hover:text-white transition">
                  Execute sudo_send <ChevronRight size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const ContactInfo: React.FC<{ icon: React.ReactNode, label: string, value: string }> = ({ icon, label, value }) => (
  <div className="flex gap-6 items-start group">
    <div className="bg-slate-900 border border-slate-800 p-4 rounded group-hover:border-indigo-500/50 transition-colors">
      {icon}
    </div>
    <div>
      <h3 className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1">{label}</h3>
      <p className="text-lg font-bold text-slate-200 tracking-tighter">{value}</p>
    </div>
  </div>
);

export default ContactPage;
