
import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Calendar, User, ChevronLeft, Tag, Hash, Share2, Printer, Bookmark } from 'lucide-react';
import { Article } from '../types';

interface Props {
  articles: Article[];
}

const ArticlePostPage: React.FC<Props> = ({ articles }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const article = articles.find(a => a.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!article) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-32 text-center font-mono">
        <div className="text-red-500 font-bold mb-4 uppercase tracking-widest text-sm">Error: ENTRY_NOT_FOUND</div>
        <h2 className="text-2xl text-slate-100 mb-8 font-black uppercase tracking-tighter italic">Log entry {id} is corrupted or missing</h2>
        <Link to="/articles" className="inline-flex items-center gap-2 text-indigo-400 hover:text-white transition uppercase text-xs font-bold tracking-widest border border-slate-800 px-6 py-3">
          <ChevronLeft size={16} /> Return_to_Buffer
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 font-mono animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-12">
        <Link to="/articles" className="inline-flex items-center gap-2 text-slate-500 hover:text-indigo-400 transition uppercase text-[10px] font-bold tracking-widest mb-8 group">
          <ChevronLeft size={14} className="group-hover:-translate-x-1 transition" /> cd ..
        </Link>

        <div className="space-y-6">
          <div className="flex flex-wrap gap-4 items-center text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            <span className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 px-2 py-1">
              <Calendar size={12} className="text-indigo-500" /> {article.date}
            </span>
            <span className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 px-2 py-1">
              <User size={12} className="text-indigo-500" /> {article.author}
            </span>
            <span className="flex items-center gap-1.5 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-1">
              ENTRY_ID: {article.id}
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-black text-slate-100 tracking-tighter leading-tight italic uppercase">
            {article.title}
          </h1>

          <div className="flex flex-wrap gap-2 pt-4">
            {article.tags.map(tag => (
              <span key={tag} className="text-[9px] px-3 py-1 bg-slate-900 border border-slate-800 text-indigo-400 uppercase font-bold tracking-tighter hover:bg-indigo-600 hover:text-white transition-colors cursor-default">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-b from-indigo-500/20 to-transparent opacity-10 blur pointer-events-none"></div>
        <div className="relative border-2 border-slate-800 bg-[#020617] p-8 md:p-12 shadow-2xl">
          {/* Header controls bar */}
          <div className="flex justify-between items-center mb-10 pb-6 border-b border-slate-800/50">
            <div className="flex gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500/30"></span>
              <span className="w-2 h-2 rounded-full bg-yellow-500/30"></span>
              <span className="w-2 h-2 rounded-full bg-green-500/30"></span>
            </div>
            <div className="flex gap-4">
              <button className="text-slate-600 hover:text-slate-300 transition" title="Save">
                <Bookmark size={14} />
              </button>
              <button className="text-slate-600 hover:text-slate-300 transition" title="Print">
                <Printer size={14} />
              </button>
              <button className="text-slate-600 hover:text-slate-300 transition" title="Share">
                <Share2 size={14} />
              </button>
            </div>
          </div>

          {/* Article Text Content */}
          <div className="prose prose-invert max-w-none">
            <div className="text-lg text-indigo-400 font-bold mb-10 italic border-l-4 border-indigo-600 pl-6 leading-relaxed bg-indigo-500/5 py-4">
              {article.summary}
            </div>
            
            <div className="text-slate-300 leading-relaxed space-y-8 whitespace-pre-wrap">
              {article.content}
            </div>
          </div>

          {/* End of record marker */}
          <div className="mt-20 pt-10 border-t border-slate-800/50 text-center">
            <div className="inline-block px-4 py-2 border border-dashed border-slate-800 text-slate-700 text-[9px] font-black tracking-[0.4em] uppercase">
              END_OF_RECORD: {article.id}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="mt-16 flex justify-between items-center border-t border-slate-900 pt-8">
        <Link to="/articles" className="text-xs font-bold text-slate-500 hover:text-indigo-400 transition uppercase tracking-widest flex items-center gap-2">
          <ChevronLeft size={16} /> Previous_Entries
        </Link>
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-xs font-bold text-slate-500 hover:text-indigo-400 transition uppercase tracking-widest"
        >
          Scroll_To_Head
        </button>
      </div>
    </div>
  );
};

export default ArticlePostPage;
