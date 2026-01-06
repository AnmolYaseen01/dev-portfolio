
import React from 'react';
import { Github, ExternalLink, Terminal, Layers, Cpu, Box } from 'lucide-react';
import { Project } from '../types';

interface Props {
  projects: Project[];
}

const ProjectsPage: React.FC<Props> = ({ projects }) => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12 font-mono">
      <div className="mb-20 border-b border-slate-800 pb-12">
        <div className="text-xs text-indigo-500 mb-2 uppercase tracking-[0.3em]">~/deployment/production</div>
        <h1 className="text-5xl font-bold mb-4 tracking-tighter text-slate-100 italic uppercase">Project_Registry.bin</h1>
        <p className="text-slate-400 max-w-2xl text-sm leading-relaxed">
          [LOG] Initializing project documentation...
          <br />
          Turning complex ideas into functional realities. Exploring the intersection of data-driven intelligence and robust software engineering.
        </p>
      </div>

      <div className="space-y-32">
        {projects.map((project, idx) => (
          <div key={project.id} className="relative group">
            {/* Timeline element for desktop */}
            <div className="absolute -left-12 top-0 h-full w-px bg-slate-800 hidden md:block"></div>
            <div className="absolute -left-[53px] top-2 w-2.5 h-2.5 bg-slate-800 rounded-full hidden md:block group-hover:bg-indigo-500 transition-colors"></div>
            
            <div className="space-y-8">
              <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-indigo-500 font-bold px-1.5 py-0.5 border border-indigo-500/30 bg-indigo-500/10">0{idx + 1}</span>
                    <span className="text-[10px] text-slate-600 font-bold tracking-widest uppercase">NODE_ID: {project.id}</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-slate-100 tracking-tight group-hover:text-indigo-400 transition-colors">{project.title}</h2>
                </div>
                <div className="flex gap-4">
                  {project.githubLink && project.githubLink !== '#' && (
                    <a href={project.githubLink} target="_blank" rel="noreferrer" className="p-3 bg-slate-900 border border-slate-800 text-slate-500 hover:text-white hover:border-indigo-500 transition-all flex items-center gap-2 text-xs">
                      <Github size={16} /> REPO
                    </a>
                  )}
                  <a href="#" className="p-3 bg-slate-900 border border-slate-800 text-slate-500 hover:text-white hover:border-indigo-500 transition-all flex items-center gap-2 text-xs">
                    <ExternalLink size={16} /> VIEW
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2 space-y-8">
                  <div className="relative">
                    <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500/20 to-transparent blur opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="relative p-6 bg-slate-900/40 border border-slate-800 leading-relaxed text-slate-300 text-sm">
                      <span className="text-indigo-500 mr-2">$ cat description.md</span>
                      <p className="mt-4">{project.description}</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 flex items-center gap-2">
                      <Layers size={14} className="text-indigo-500" /> System_Outcomes
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-4">
                      {project.outcomes.map((outcome, i) => (
                        <div key={i} className="flex gap-3 text-xs text-slate-400">
                          <span className="text-indigo-900 font-bold">[{i+1}]</span>
                          <span className="leading-relaxed">{outcome}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-10">
                   <div className="space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 flex items-center gap-2">
                      <Cpu size={14} className="text-indigo-500" /> Technology_Graph
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map(tech => (
                        <span key={tech} className="px-3 py-1 bg-slate-900 border border-slate-800 text-slate-500 text-[10px] uppercase font-bold tracking-tighter hover:text-indigo-400 hover:border-indigo-500/30 transition-all cursor-default">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-6 border border-slate-800 bg-slate-900/20 rounded-lg">
                    <div className="flex items-center gap-2 text-[10px] text-slate-600 font-bold uppercase mb-4">
                      <Box size={12} /> Resource_Status
                    </div>
                    <div className="space-y-3 text-[10px] font-mono">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Uptime:</span>
                        <span className="text-green-500">100% stable</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Priority:</span>
                        <span className="text-yellow-500">High</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Visibility:</span>
                        <span className="text-slate-300">Public</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Footer hint */}
      <div className="mt-40 text-center text-[10px] text-slate-600 uppercase tracking-[0.5em] font-bold">
        END_OF_REGISTRY
      </div>
    </div>
  );
};

export default ProjectsPage;
