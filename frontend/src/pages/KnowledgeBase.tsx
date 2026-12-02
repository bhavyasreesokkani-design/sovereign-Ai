import React, { useEffect, useState } from 'react';
import { BookOpen, Search, Sparkles } from 'lucide-react';
import { api } from '../services/api';
import type { KnowledgeDocument, RAGSearchResult } from '../types';

export const KnowledgeBase: React.FC = () => {
  const [sops, setSops] = useState<KnowledgeDocument[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('procedure for high compressor bearing temperature');
  const [searchResults, setSearchResults] = useState<RAGSearchResult[]>([]);
  const [isSearching, setIsSearching] = useState<boolean>(false);

  useEffect(() => {
    async function loadSops() {
      try {
        const docs = await api.getKnowledge();
        setSops(docs);
      } catch (err) {
        console.error(err);
      }
    }
    loadSops();
    handleSearch();
  }, []);

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    setIsSearching(true);
    try {
      const res = await api.searchKnowledge(searchQuery);
      setSearchResults(res.sources || []);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight flex items-center space-x-2">
            <BookOpen className="w-6 h-6 text-purple-400" />
            <span>Local RAG Knowledge Base</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Private SOP vector index with zero external telemetry. Queries remain strictly local.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-xs font-mono text-purple-300 bg-purple-950/80 border border-purple-800 px-3 py-1 rounded-full">
            FAISS / SQLite Vector Index Active
          </span>
        </div>
      </div>

      {/* RAG Search Bar Card */}
      <div className="p-5 rounded-xl glass-panel space-y-4 border border-purple-500/20">
        <div className="flex items-center space-x-2 text-xs font-semibold text-purple-300 uppercase tracking-wider">
          <Sparkles className="w-4 h-4 text-purple-400" />
          <span>Local SOP Vector Retrieval Engine</span>
        </div>

        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="Search local SOPs, manuals, or safety guidelines..."
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
            />
          </div>
          <button
            onClick={handleSearch}
            className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-medium text-xs shadow-lg shadow-purple-500/20 transition"
          >
            {isSearching ? 'Searching...' : 'Vector Search'}
          </button>
        </div>
      </div>

      {/* Grid: Left Search Results, Right Pre-seeded SOPs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Search Results (Left 7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            RAG Context Matches ({searchResults.length})
          </h2>

          <div className="space-y-3">
            {searchResults.map((res, i) => (
              <div key={i} className="p-4 rounded-xl glass-card border-l-4 border-l-purple-500 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-white">{res.title}</span>
                  <span className="font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800 text-[10px]">
                    {res.confidence}% Match
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-3 rounded-lg border border-slate-800/80 font-mono">
                  "{res.snippet}"
                </p>
                <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono pt-1">
                  <span>Category: {res.category}</span>
                  <span>Source File: {res.matched_source}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SOP Repository List (Right 5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Indexed SOP Library ({sops.length})
          </h2>

          <div className="space-y-2">
            {sops.map((s) => (
              <div key={s.id} className="p-3.5 rounded-xl glass-card border border-slate-800 space-y-1.5">
                <div className="flex justify-between items-start">
                  <h3 className="text-xs font-bold text-white max-w-[220px]">{s.title}</h3>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-slate-900 text-purple-300 border border-purple-900/60 font-mono">
                    {s.category}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 line-clamp-2">{s.content_summary}</p>
                <div className="text-[10px] text-slate-500 font-mono pt-1">
                  Vector ID: {s.vector_id}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
