
import React from 'react';
import { Construction, FlaskConical, Palette, Share2, Users, Target, Activity } from 'lucide-react';

const FocusAreasPage: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12 font-mono">
      <div className="mb-20 border-b border-slate-800 pb-12">
        <div className="text-xs text-indigo-500 mb-2 uppercase tracking-[0.3em] font-bold">~/strategic/priorities.md</div>
        <h1 className="text-5xl font-bold mb-4 tracking-tighter text-slate-100 italic uppercase">Focus_Areas.log</h1>
        <p className="text-slate-400 max-w-2xl text-sm leading-relaxed">
          Every day is about building, learning, and pushing boundaries—because I believe that the best ideas come to life when <span className="text-indigo-400 font-bold">curiosity meets action</span>.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <FocusCard 
          icon={<Construction size={24} />}
          title="Building & Innovating"
          content="I’m working on creating intelligent platforms and tools that solve real problems. Right now, I’m developing projects that combine AI, web, and mobile technologies to make processes smarter and more intuitive."
          tags={['AI Platforms', 'Intelligent Tools', 'Smart Processes']}
          status="active_development"
        />

        <FocusCard 
          icon={<FlaskConical size={24} />}
          title="Learning & Experimenting"
          content="I love staying ahead of the curve, so I’m diving deep into AI-powered solutions, full-stack development, and data science applications. Experimenting with new frameworks, exploring advanced algorithms, and testing innovative ideas keeps me sharp and inspired."
          tags={['R&D', 'Full-stack', 'Data Science']}
          status="continuous_growth"
        />

        <FocusCard 
          icon={<Palette size={24} />}
          title="Design & User Experience"
          content="I’m refining my approach to building interfaces that are not just functional but enjoyable to use. Clean, intuitive, and human-centered design is a constant focus."
          tags={['UI/UX', 'Human-Centered', 'Aesthetics']}
          status="optimization_loop"
        />

        <FocusCard 
          icon={<Share2 size={24} />}
          title="Sharing Knowledge"
          content="I’m passionate about spreading insights and documenting my journey. From writing articles to creating tutorials, I want others to learn, grow, and be inspired by the work I’m doing."
          tags={['Tutorials', 'Documentation', 'Teaching']}
          status="outreach_module"
        />

        <div className="md:col-span-2">
          <div className="p-10 bg-indigo-600/5 border-2 border-indigo-500/20 relative group overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Users size={120} />
            </div>
            <div className="flex flex-col md:flex-row gap-10 items-center">
              <div className="bg-indigo-600 p-4 rounded-lg text-white">
                <Users size={32} />
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl font-black text-slate-100 uppercase italic tracking-tighter">Collaborating & Growing</h3>
                <p className="text-slate-400 text-sm leading-relaxed max-w-2xl">
                  I’m actively teaming up with creative minds, entrepreneurs, and innovators to turn ideas into real-world solutions. Collaboration keeps the energy high and the outcomes meaningful.
                </p>
                <div className="flex gap-4 pt-4">
                  <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest border border-indigo-500/30 px-2 py-1">Partnerships</span>
                  <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest border border-indigo-500/30 px-2 py-1">Co-Innovation</span>
                  <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest border border-indigo-500/30 px-2 py-1">Real-world ROI</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-24 text-center space-y-4">
        <Activity size={24} className="mx-auto text-indigo-500 animate-pulse" />
        <p className="text-[10px] text-slate-600 uppercase tracking-[0.5em] font-bold">
          SYSTEM_OBJECTIVE: MAX_IMPACT_THROUGH_INNOVATION
        </p>
      </div>
    </div>
  );
};

interface CardProps {
  icon: React.ReactNode;
  title: string;
  content: string;
  tags: string[];
  status: string;
}

const FocusCard: React.FC<CardProps> = ({ icon, title, content, tags, status }) => (
  <div className="p-8 bg-slate-900/40 border border-slate-800 hover:border-indigo-500/50 transition-all flex flex-col group relative">
    <div className="absolute top-4 right-4 text-[8px] font-bold text-slate-700 uppercase tracking-widest">
      STATUS: {status}
    </div>
    <div className="text-indigo-500 mb-6 group-hover:scale-110 transition-transform w-fit">
      {icon}
    </div>
    <h3 className="text-xl font-black text-slate-100 uppercase italic tracking-tighter mb-4 group-hover:text-indigo-400 transition-colors">
      {title}
    </h3>
    <p className="text-slate-400 text-xs leading-relaxed mb-8">
      {content}
    </p>
    <div className="mt-auto flex flex-wrap gap-2">
      {tags.map(tag => (
        <span key={tag} className="text-[9px] px-2 py-0.5 bg-slate-900 text-slate-500 border border-slate-800 uppercase font-bold tracking-tighter">
          {tag}
        </span>
      ))}
    </div>
  </div>
);

export default FocusAreasPage;
