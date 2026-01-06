
import React from 'react';
import { Target, Heart, Zap, Coffee, Code, BookOpen } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12 font-mono">
      <div className="mb-20">
        <div className="text-xs text-indigo-500 mb-2 uppercase tracking-[0.3em] font-bold"># README.md</div>
        <h1 className="text-5xl md:text-6xl font-bold mb-10 text-slate-100 tracking-tighter italic">Who is anmol_yaseen?</h1>
        
        <div className="space-y-8 text-lg text-slate-400 leading-relaxed border-l-2 border-indigo-600 pl-10">
          <p>
            I’m someone who’s <span className="text-white font-bold underline decoration-indigo-500 decoration-2 underline-offset-4">endlessly curious</span> and loves exploring how things work—especially in technology, data, and AI. 
            I enjoy building solutions that not only solve problems but also make life a little easier for others.
          </p>
          <p>
            I’m a believer in <span className="text-indigo-400">learning by doing</span>, and I find joy in turning ideas into real projects that teach, inspire, or help people in meaningful ways.
          </p>
          <p>
            I like to think deeply about how technology and creativity intersect. To me, <span className="text-white italic">knowledge is most powerful when it’s shared</span>, so I document, create, and share what I learn.
          </p>
          <p className="text-base text-slate-500">
            Challenges don’t intimidate me—they excite me—because every problem is a chance to grow, improve, and try something new.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
        <section className="p-10 bg-slate-900/40 border-2 border-slate-800 hover:border-indigo-500/50 transition-all relative overflow-hidden group">
          <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <Heart size={120} />
          </div>
          <h2 className="text-xs font-bold flex items-center gap-2 text-indigo-400 uppercase tracking-[0.2em] mb-8">
            <Heart size={14} /> Core_Values.json
          </h2>
          <ul className="space-y-6 text-slate-300 text-sm">
            <li className="flex gap-4">
              <span className="text-indigo-600 font-bold select-none">0x01</span>
              <span><strong className="text-white">Curiosity:</strong> Exploring the "why" behind every "how".</span>
            </li>
            <li className="flex gap-4">
              <span className="text-indigo-600 font-bold select-none">0x02</span>
              <span><strong className="text-white">Empathy:</strong> Creating for human impact first.</span>
            </li>
            <li className="flex gap-4">
              <span className="text-indigo-600 font-bold select-none">0x03</span>
              <span><strong className="text-white">Purpose:</strong> Every line of code should matter.</span>
            </li>
          </ul>
        </section>
        
        <section className="p-10 bg-slate-900/40 border-2 border-slate-800 hover:border-indigo-500/50 transition-all relative group">
          <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <Zap size={120} />
          </div>
          <h2 className="text-xs font-bold flex items-center gap-2 text-indigo-400 uppercase tracking-[0.2em] mb-8">
            <Zap size={14} /> Builder_Mindset.bin
          </h2>
          <p className="text-slate-400 leading-relaxed text-sm">
            At my core, I’m a <span className="text-indigo-400">builder</span>, a thinker, and a lifelong learner, always seeking ways to learn, grow, and make a difference in whatever I do.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2 text-[10px] text-slate-500 uppercase font-bold tracking-widest">
              <BookOpen size={12} /> Learner
            </div>
            <div className="flex items-center gap-2 text-[10px] text-slate-500 uppercase font-bold tracking-widest">
              <Code size={12} /> Builder
            </div>
            <div className="flex items-center gap-2 text-[10px] text-slate-500 uppercase font-bold tracking-widest">
              <Target size={12} /> Strategist
            </div>
            <div className="flex items-center gap-2 text-[10px] text-slate-500 uppercase font-bold tracking-widest">
              <Coffee size={12} /> Powered
            </div>
          </div>
        </section>
      </div>

      <div className="py-12 border-t border-slate-900">
        <h2 className="text-center text-[10px] font-mono uppercase tracking-[0.5em] text-slate-600 mb-12">System_Stack_Inventory</h2>
        <div className="flex flex-wrap justify-center gap-3">
          {['Python', 'PyTorch', 'HuggingFace', 'NLP', 'TypeScript', 'React', 'Excel_Power_User', 'PostgreSQL', 'Agile_Scrum'].map((skill) => (
            <span key={skill} className="px-4 py-2 bg-[#020617] border border-slate-800 text-slate-500 text-[11px] font-bold tracking-tighter hover:text-indigo-400 hover:border-indigo-500/50 transition-all cursor-default">
              {skill}.dll
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
