
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Terminal as ShellIcon, 
  ChevronRight, 
  Activity, 
  Zap, 
  Code, 
  User, 
  Cpu, 
  Sparkles, 
  Award, 
  ShieldCheck,
  FileText,
  Calendar,
  ArrowRight
} from 'lucide-react';
import { Certification, Article } from '../types';

interface Props {
  certs?: Certification[];
  articles?: Article[];
}

const HomePage: React.FC<Props> = ({ certs = [], articles = [] }) => {
  // Show top 4 certifications on homepage
  const featuredCerts = certs.slice(0, 4);
  // Show top 3 articles on homepage
  const featuredArticles = articles.slice(0, 3);

  return (
    <div className="space-y-24 px-6 max-w-6xl mx-auto font-mono">
      
      {/* Hero Section */}
      <section className="pt-12 md:pt-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8 animate-in fade-in slide-in-from-left-4 duration-700">
          <div className="inline-flex items-center gap-3 text-indigo-400 text-xs tracking-widest font-bold uppercase">
            <Activity size={14} className="animate-pulse" /> 
            <span>Status: building_meaningful_impact</span>
          </div>
          
          <div className="space-y-2">
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-slate-100 leading-none uppercase">
              ANMOL <span className="text-indigo-600 italic">YASEEN</span>
            </h1>
            <p className="text-sm md:text-base text-indigo-400 font-bold tracking-[0.2em] uppercase">
              Community Manager | Entrepreneur | AI & Data Science Enthusiast
            </p>
          </div>
          
          <p className="text-xl text-slate-400 max-w-lg font-light leading-relaxed border-l-2 border-slate-800 pl-6 italic">
            "I build tools, systems, and experiences that actually help people. Turning ideas into real, useful, and meaningful innovations."
          </p>
          
          <div className="flex flex-wrap gap-4 pt-6">
            <Link to="/projects" className="px-8 py-4 bg-white text-black font-black uppercase tracking-tighter hover:bg-indigo-600 hover:text-white transition-all flex items-center gap-2 group">
              ./view_impact <ChevronRight size={18} className="group-hover:translate-x-1 transition" />
            </Link>
            <Link to="/contact" className="px-8 py-4 border-2 border-slate-800 text-slate-500 font-black uppercase tracking-tighter hover:border-white hover:text-white transition-all">
              open_connection
            </Link>
          </div>
        </div>

        <div className="relative group flex justify-center lg:justify-end animate-in fade-in slide-in-from-right-4 duration-700">
          {/* Avatar Placeholder / Decorative Element */}
          <div className="relative w-64 h-64 md:w-80 md:h-80 overflow-hidden border-2 border-slate-800 bg-[#020617] group-hover:border-indigo-500 transition-colors duration-500">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #4f46e5 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
            
            {/* The "Photo" Placeholder */}
            <div className="absolute inset-0 flex items-center justify-center">
              <User size={120} className="text-slate-800 group-hover:text-indigo-900 transition-colors duration-500" />
            </div>
            
            {/* Scanline effect */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-indigo-500/5 to-transparent h-1/2 w-full animate-scan"></div>
            
            {/* UI Overlays */}
            <div className="absolute top-4 left-4 text-[8px] font-bold text-slate-600 uppercase tracking-widest leading-relaxed">
              Subject_Identity: 001<br/>
              Core_Values: [Impact, Clarity, Growth]<br/>
              Loc: 33.6844° N, 73.0479° E
            </div>
            <div className="absolute bottom-4 right-4 text-[8px] font-bold text-indigo-500 uppercase tracking-[0.3em]">
              Innovation_Engine: ONLINE
            </div>
          </div>
          
          {/* Decorative bits */}
          <div className="absolute -top-4 -right-4 w-12 h-12 border-t-2 border-r-2 border-indigo-500/30"></div>
          <div className="absolute -bottom-4 -left-4 w-12 h-12 border-b-2 border-l-2 border-slate-800"></div>
        </div>
      </section>

      {/* Featured Articles Section */}
      <section className="space-y-12">
        <div className="flex justify-between items-end border-b border-slate-900 pb-8">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-indigo-400 text-xs tracking-widest font-bold uppercase">
              <FileText size={14} /> 
              <span>Insight_Buffer.bin</span>
            </div>
            <h2 className="text-3xl font-black text-slate-100 uppercase italic tracking-tighter">Featured_Logs.log</h2>
          </div>
          <Link to="/articles" className="text-[10px] font-bold text-slate-500 hover:text-indigo-400 transition uppercase tracking-widest flex items-center gap-2">
            read_full_archives <ChevronRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredArticles.map((article) => (
            <Link key={article.id} to={`/articles/${article.id}`} className="p-8 bg-slate-900/20 border border-slate-800 hover:border-indigo-500/50 transition-all group flex flex-col h-full relative overflow-hidden">
              <div className="flex justify-between items-start mb-6">
                <div className="text-indigo-500 group-hover:scale-110 transition-transform">
                  <FileText size={20} />
                </div>
                <div className="flex items-center gap-2 text-[10px] font-bold text-slate-600 uppercase">
                  <Calendar size={12} /> {article.date}
                </div>
              </div>
              
              <h3 className="text-xl font-black text-slate-100 uppercase tracking-tighter italic mb-4 group-hover:text-indigo-400 transition-colors leading-tight">
                {article.title}
              </h3>
              
              <p className="text-[11px] text-slate-500 font-bold uppercase tracking-tight leading-relaxed mb-8 flex-grow">
                {article.summary}
              </p>
              
              <div className="flex items-center gap-3 text-[9px] font-black text-indigo-500 uppercase tracking-[0.2em] group-hover:gap-5 transition-all">
                ACCESS_ENTRY <ArrowRight size={14} />
              </div>

              {/* Decorative accent */}
              <div className="absolute bottom-0 right-0 w-8 h-8 bg-indigo-500/5 translate-x-4 translate-y-4 rotate-45 group-hover:bg-indigo-500/10 transition-colors"></div>
            </Link>
          ))}
          {featuredArticles.length === 0 && (
            <div className="col-span-full p-12 text-center text-slate-700 border border-dashed border-slate-800 uppercase text-[10px] font-bold tracking-[0.5em]">
              Buffer_Empty: No_Featured_Logs_Found
            </div>
          )}
        </div>
      </section>

      {/* Featured Certifications Section */}
      <section className="space-y-12">
        <div className="flex justify-between items-end border-b border-slate-900 pb-8">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-indigo-400 text-xs tracking-widest font-bold uppercase">
              <Award size={14} /> 
              <span>Credentials_Verification</span>
            </div>
            <h2 className="text-3xl font-black text-slate-100 uppercase italic tracking-tighter">Validated_Certs.bin</h2>
          </div>
          <Link to="/certifications" className="text-[10px] font-bold text-slate-500 hover:text-indigo-400 transition uppercase tracking-widest flex items-center gap-2">
            view_full_vault <ChevronRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {featuredCerts.map((cert) => (
            <div key={cert.id} className="p-6 bg-slate-900/30 border border-slate-800 flex items-center justify-between group hover:border-indigo-500/50 transition-all">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 flex items-center justify-center bg-indigo-500/10 text-indigo-500 shrink-0">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-200 group-hover:text-indigo-400 transition-colors uppercase tracking-tight">{cert.title}</h3>
                  <p className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">{cert.institution}</p>
                </div>
              </div>
              <div className="text-[9px] text-slate-700 font-bold opacity-0 group-hover:opacity-100 transition-opacity">VALID_CREDENTIAL</div>
            </div>
          ))}
        </div>
      </section>

      {/* Manifesto Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-3 text-indigo-400 text-xs tracking-widest font-bold uppercase">
            <Cpu size={14} /> 
            <span>Module: Personal_Operating_System</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-slate-100 leading-tight uppercase italic">
            IMPACT_OVER<br/><span className="text-indigo-600">IMPRESSIONS.</span>
          </h2>

          <p className="text-lg text-slate-400 max-w-lg font-light leading-relaxed border-l-2 border-indigo-600 pl-6">
            I’m someone who’s endlessly curious about the world and how things work. I value <span className="text-white font-bold">clarity, honesty, and efficiency</span>, approaching every challenge with a fusion of <span className="text-indigo-400">logic and creativity</span>.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link to="/about" className="px-6 py-3 border border-slate-800 text-slate-400 text-xs font-bold uppercase tracking-widest hover:text-white hover:border-white transition-all">
              man anmol_yaseen
            </Link>
          </div>
        </div>

        {/* Manifesto Code Block */}
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-slate-800 opacity-20 blur group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative code-block font-mono text-[10px] md:text-xs border-2 border-slate-800 bg-[#020617] p-8 shadow-2xl">
            <div className="flex gap-2 mb-6 border-b border-slate-800/50 pb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-800"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-slate-800"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-slate-800"></span>
              <span className="ml-4 text-slate-600 font-bold tracking-widest uppercase">Purpose.sh</span>
            </div>
            <pre className="text-indigo-300 leading-relaxed whitespace-pre-wrap">
              <code>{`#!/usr/bin/env anmol-yaseen

# Core directive: Build for human impact
# Logic + Creativity = Solution

async function innovate() {
  const mission = "Empower people via tech";
  const priority = "Real, useful, meaningful";
  
  while (isCurious()) {
    const challenge = await scanWorldForInefficiency();
    
    // Clarity and honesty guide the build
    const tool = await develop(challenge, {
      logic: true,
      creative: true,
      minimalWaste: true
    });
    
    if (tool.createsImpact()) {
      deploy(tool);
    }
    
    await learnAndIterate();
  }
}

innovate();`}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* Philosophy Grid */}
      <section className="py-24 border-t border-slate-900 grid grid-cols-1 md:grid-cols-3 gap-0 border-x border-slate-900">
        <div className="p-12 border-b md:border-b-0 md:border-r border-slate-900 hover:bg-indigo-500/5 transition-colors group">
          <Zap className="text-indigo-500 mb-6 group-hover:scale-110 transition-transform" size={24} />
          <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-200 mb-4">Real Impact</h3>
          <p className="text-slate-500 text-xs leading-relaxed uppercase font-bold tracking-tight">
            I don't just build to look impressive. I build tools and systems that actually solve problems and empower people.
          </p>
        </div>
        <div className="p-12 border-b md:border-b-0 md:border-r border-slate-900 hover:bg-indigo-500/5 transition-colors group">
          <Sparkles className="text-indigo-500 mb-6 group-hover:scale-110 transition-transform" size={24} />
          <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-200 mb-4">Logic + Creativity</h3>
          <p className="text-slate-500 text-xs leading-relaxed uppercase font-bold tracking-tight">
            Structured thinking meets unbounded imagination. I find the elegant middle ground where ideas turn into reality.
          </p>
        </div>
        <div className="p-12 hover:bg-indigo-500/5 transition-colors group">
          <Code className="text-indigo-500 mb-6 group-hover:scale-110 transition-transform" size={24} />
          <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-200 mb-4">Efficiency</h3>
          <p className="text-slate-500 text-xs leading-relaxed uppercase font-bold tracking-tight">
            Values clarity and honesty above all. I approach innovation with drive, but always with a focus on what matters.
          </p>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
