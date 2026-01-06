
import React from 'react';
import { Award, Calendar, ExternalLink, ShieldCheck, Cpu } from 'lucide-react';
import { Certification } from '../types';

interface Props {
  certs: Certification[];
}

const CertificationsPage: React.FC<Props> = ({ certs }) => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12 font-mono">
      <div className="mb-20 border-b border-slate-800 pb-12">
        <div className="text-xs text-indigo-500 mb-2 uppercase tracking-[0.3em] font-bold">~/vault/credentials</div>
        <h1 className="text-5xl font-bold mb-4 tracking-tighter text-slate-100 italic uppercase">Validated_Certs.exe</h1>
        <p className="text-slate-400 max-w-2xl text-sm leading-relaxed">
          [STATUS] Scanning academic and professional credentials... 
          <br />
          Verification of technical competency in Machine Learning, AI, and Systems Engineering.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certs.map((cert) => (
          <div key={cert.id} className="group relative bg-[#1e293b]/20 border border-slate-800 p-8 hover:border-indigo-500/50 transition-all flex flex-col overflow-hidden">
            {/* Background scanline effect */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-indigo-500/10 group-hover:bg-indigo-500/30 transition-colors"></div>
            
            <div className="flex justify-between items-start mb-6">
              <div className="bg-indigo-500/10 p-2 text-indigo-500">
                <ShieldCheck size={20} />
              </div>
              <span className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">Auth: Valid</span>
            </div>
            
            <h3 className="text-lg font-bold mb-2 text-slate-100 group-hover:text-indigo-400 transition-colors leading-tight">
              {cert.title}
            </h3>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-4">
              {cert.institution}
            </p>
            
            <div className="flex items-center gap-2 text-slate-600 text-[10px] mb-8">
              <Calendar size={12} /> ISSUED: {cert.date}
            </div>

            <div className="space-y-4 mt-auto">
              <div className="flex flex-wrap gap-1.5">
                {cert.skills.map(skill => (
                  <span key={skill} className="text-[9px] px-2 py-0.5 bg-slate-900 text-slate-500 border border-slate-800 rounded uppercase font-bold">
                    {skill}
                  </span>
                ))}
              </div>

              {cert.link && (
                <a 
                  href={cert.link} 
                  target="_blank" 
                  rel="noreferrer"
                  className="pt-4 border-t border-slate-800/50 flex items-center justify-center gap-2 text-[10px] font-bold text-indigo-400 hover:text-white transition group-hover:gap-3"
                >
                  VERIFY_CREDENTIAL <ExternalLink size={12} />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-20 p-8 border border-dashed border-slate-800 flex items-center justify-center gap-4 text-slate-600">
        <Cpu size={20} className="animate-spin-slow" />
        <span className="text-xs uppercase tracking-widest font-bold">Continuous Integration of New Skills...</span>
      </div>
    </div>
  );
};

export default CertificationsPage;
