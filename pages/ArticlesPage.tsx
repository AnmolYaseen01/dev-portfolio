
import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight, Hash, Terminal as ShellIcon, FileText } from 'lucide-react';
import { Article } from '../types';

interface Props {
  articles: Article[];
}

const ArticlesPage: React.FC<Props> = ({ articles }) => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12 font-mono">
      <div className="mb-20 border-b border-slate-800 pb-12">
        <div className="text-xs text-indigo-500 mb-2 uppercase tracking-[0.3em] font-bold">~/logs/insights</div>
        <h1 className="text-5xl font-bold mb-4 tracking-tighter text-slate-100 italic uppercase">Log_Viewer.sh</h1>
        <p className="text-slate-400 max-w-2xl text-sm leading-relaxed">
          Documentation of research findings, technical implementations, and entrepreneurial insights. 
          <br />
          [FILTER]: All_Entries
        </p>
      </div>

      <div className="space-y-20">
        {articles.length === 0 ? (
          <div className="py-20 text-center font-mono border border-dashed border-slate-800">
            <span className="text-slate-600 text-xs uppercase tracking-widest">No log entries found in current buffer...</span>
          </div>
        ) : (
          articles.map((article) => (
            <article key={article.id} className="group relative">
              {/* Vertical timeline line for hip look */}
              <div className="absolute -left-10 top-2 bottom-0 w-[1px] bg-slate-800 hidden md:block"></div>
              <div className="absolute -left-[45px] top-2 w-3 h-3 bg-slate-900 border border-slate-700 rounded-full hidden md:block group-hover:bg-indigo-500 transition-colors"></div>

              <div className="space-y-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div className="flex items-center gap-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                    <span className="flex items-center gap-1.5"><Calendar size={12} className="text-indigo-500" /> {article.date}</span>
                    <span className="flex items-center gap-1.5"><User size={12} className="text-indigo-500" /> {article.author}</span>
                  </div>
                  <div className="flex gap-2">
                    {article.tags.map(tag => (
                      <span key={tag} className="text-[9px] px-2 py-0.5 bg-slate-900 border border-slate-800 text-indigo-400 uppercase font-bold tracking-tighter">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <Link to={`/articles/${article.id}`} className="block space-y-4">
                  <div className="flex items-start gap-4">
                     <FileText size={24} className="text-slate-700 group-hover:text-indigo-500 transition-colors shrink-0 mt-1" />
                     <h3 className="text-2xl md:text-4xl font-black text-slate-100 group-hover:text-indigo-400 transition-colors tracking-tighter leading-none italic">
                        {article.title.toUpperCase()}
                     </h3>
                  </div>
                  
                  <p className="text-slate-400 leading-relaxed text-sm max-w-2xl border-l-2 border-slate-800 pl-6 ml-10">
                    {article.summary}
                  </p>
                  
                  <div className="flex items-center gap-3 text-[10px] font-bold text-indigo-400 group-hover:gap-5 transition-all ml-10 uppercase tracking-widest">
                    READ_FULL_LOG_ENTRY <ArrowRight size={14} />
                  </div>
                </Link>
              </div>
            </article>
          ))
        )}
      </div>

      <div className="mt-32 text-center">
        <button className="text-[10px] font-bold text-slate-600 hover:text-white transition uppercase tracking-[0.5em]">
          Load_More_Data...
        </button>
      </div>
    </div>
  );
};

export default ArticlesPage;
