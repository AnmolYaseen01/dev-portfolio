
import React from 'react';
import { GitBranch, Compass, Rocket, Zap, Users, ShieldCheck, Activity, ChevronRight } from 'lucide-react';

const JourneyPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12 font-mono">
      <div className="mb-20 border-b border-slate-800 pb-12">
        <div className="text-xs text-indigo-500 mb-2 uppercase tracking-[0.3em] font-bold">~/life/history --graph</div>
        <h1 className="text-5xl font-bold mb-4 tracking-tighter text-slate-100 italic uppercase">System_Evolution.log</h1>
        <p className="text-slate-400 max-w-2xl text-sm leading-relaxed border-l-2 border-indigo-600 pl-6 italic">
          "My journey has been defined by showing up before I felt ready and learning by doing. I trust consistency over motivation."
        </p>
      </div>

      <div className="relative space-y-16">
        {/* The Timeline Line */}
        <div className="absolute left-6 top-0 bottom-0 w-px bg-slate-800 hidden md:block"></div>

        <TimelineEntry 
          icon={<Compass />}
          phase="Early Phase"
          title="Exploration & Self-Learning"
          desc="I began as a self-driven learner, exploring technology, content, and digital tools out of curiosity. This phase was about experimentation—learning how things work and developing the habit of learning independently."
          status="bootstrapped"
        />

        <TimelineEntry 
          icon={<Zap />}
          phase="Skill-Building Phase"
          title="Intentional Growth"
          desc="I started learning skills with purpose: digital marketing, content writing, and data science fundamentals. Instead of collecting certificates, I focused on applicability—choosing skills that solve real problems."
          status="optimizing"
        />

        <TimelineEntry 
          icon={<Activity />}
          phase="Freelancing Phase"
          title="Real-World Exposure (Fiverr)"
          desc="Entering freelancing was a major turning point. It taught me client psychology, scope control, and pricing. It transformed me from someone with skills into someone who could monetize and scale them responsibly."
          status="production"
        />

        <TimelineEntry 
          icon={<ShieldCheck />}
          phase="Professional Phase"
          title="Applications & Interviews"
          desc="Job applications and interviews became formative experiences. Each interview taught me how to communicate my thinking, defend decisions, and handle rejection as valuable data for refinement."
          status="refining"
        />

        <TimelineEntry 
          icon={<Users />}
          phase="Leadership Aspiration"
          title="GDG Lead Application"
          desc="Applying for the GDG Lead role marked a shift from individual growth to community impact. It clarified my vision for leadership—service over visibility, and building ecosystems rather than just participating."
          status="branching"
        />

        <TimelineEntry 
          icon={<Rocket />}
          phase="Builder Phase"
          title="Systems & Initiatives"
          desc="Designing solutions, thinking in systems, and aligning technology with purpose. Focusing on scalability, automation, and long-term impact through ownership and designed products."
          status="scaling"
        />

        <div className="md:ml-20 p-8 bg-indigo-600/5 border-2 border-indigo-500/20 relative group">
          <div className="absolute -top-4 -left-4 bg-indigo-600 p-3 rounded-none text-white">
            <Activity size={20} className="animate-pulse" />
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-black text-slate-100 uppercase italic tracking-tighter">Present: Purpose-Driven Growth</h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              Today, I operate with clarity. I continue learning, building, and applying—combining strategy, technology, and creativity. My focus is on meaningful work and creating systems that empower people.
            </p>
            <div className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest flex items-center gap-2">
              RUNTIME_STATUS: STABLE_AND_EXPANDING <ChevronRight size={14} />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-24 text-center">
        <div className="inline-block px-6 py-2 border border-slate-800 text-slate-700 text-[10px] font-bold uppercase tracking-[0.5em]">
          EOF_HISTORY
        </div>
      </div>
    </div>
  );
};

interface TimelineProps {
  icon: React.ReactNode;
  phase: string;
  title: string;
  desc: string;
  status: string;
}

const TimelineEntry: React.FC<TimelineProps> = ({ icon, phase, title, desc, status }) => (
  <div className="relative md:ml-20 group">
    {/* Dot on the timeline */}
    <div className="absolute -left-[61px] top-1.5 w-2.5 h-2.5 bg-slate-800 rounded-full border-2 border-[#0f172a] hidden md:block group-hover:bg-indigo-500 group-hover:scale-125 transition-all duration-300"></div>
    
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-indigo-500 bg-indigo-500/10 p-2 rounded group-hover:scale-110 transition-transform">
            {/* Fix: Explicitly cast icon to React.ReactElement<any> to resolve type mismatch with 'size' prop in cloneElement */}
            {React.cloneElement(icon as React.ReactElement<any>, { size: 18 })}
          </span>
          <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{phase}</span>
        </div>
        <span className="text-[8px] font-mono text-slate-700 border border-slate-800 px-2 py-0.5 rounded uppercase">NODE_{status}</span>
      </div>
      
      <h3 className="text-2xl font-black text-slate-100 uppercase tracking-tighter italic group-hover:text-indigo-400 transition-colors">
        {title}
      </h3>
      
      <p className="text-slate-400 text-sm leading-relaxed max-w-2xl border-l border-slate-800 pl-6 group-hover:border-indigo-500 transition-colors">
        {desc}
      </p>
    </div>
  </div>
);

export default JourneyPage;
