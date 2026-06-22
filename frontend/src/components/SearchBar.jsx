import { useState } from 'react';

const TRENDING_TAGS = [
  { label: '🌿 Nature', query: 'nature landscape' },
  { label: '💼 Business', query: 'business technology' },
  { label: '🎨 Abstract', query: 'abstract art' },
  { label: '🍕 Food', query: 'food photography' },
  { label: '🏛️ Architecture', query: 'architecture modern' },
  { label: '👥 People', query: 'people lifestyle' },
];

export default function SearchBar({ onSearch, loading }) {
  const [input, setInput] = useState('');
  const [perPage, setPerPage] = useState(20);
  const [sort, setSort] = useState('popular');
  const [orientation, setOrientation] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;
    onSearch(input.trim(), { perPage, sort, orientation });
  };

  const handleTagClick = (query) => {
    setInput(query);
    onSearch(query, { perPage, sort, orientation });
  };

  return (
    <section className="pt-28 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto text-center">
        {/* Hero Title */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display tracking-tight leading-tight mb-5 animate-fade-in-up">
          Discover Stunning
          <br />
          <span className="gradient-text">Stock Images</span>
        </h1>
        <p className="text-slate-400 text-base sm:text-lg max-w-xl mx-auto mb-10 animate-fade-in-up opacity-0" style={{ animationDelay: '0.15s' }}>
          Search millions of high-quality images from Shutterstock. Preview, explore keywords, and download — all in one place.
        </p>

        {/* Search Form */}
        <form onSubmit={handleSubmit} className="animate-fade-in-up opacity-0" style={{ animationDelay: '0.3s' }}>
          <div className="relative flex items-center search-glow rounded-2xl bg-surface-100 border border-white/10 overflow-hidden">
            {/* Search Icon */}
            <svg
              className="absolute left-4 w-5 h-5 text-slate-500 pointer-events-none"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>

            <input
              type="text"
              id="search-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Search for images... e.g. 'sunset mountains'"
              className="w-full bg-transparent text-white placeholder-slate-500 py-4 pl-12 pr-4 text-base focus:outline-none"
            />

            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="gradient-btn flex items-center gap-2 px-6 py-2.5 mr-2 rounded-xl text-white font-semibold text-sm
                         disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer"
            >
              <span className="relative z-10 flex items-center gap-2">
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Searching...
                  </>
                ) : (
                  <>
                    Search
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </>
                )}
              </span>
            </button>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-5">
            <FilterSelect label="Per Page" id="per-page-select" value={perPage} onChange={(v) => setPerPage(Number(v))}>
              <option value="20">20</option>
              <option value="40">40</option>
              <option value="60">60</option>
              <option value="100">100</option>
            </FilterSelect>

            <FilterSelect label="Sort By" id="sort-select" value={sort} onChange={setSort}>
              <option value="popular">Popular</option>
              <option value="newest">Newest</option>
              <option value="relevance">Relevance</option>
            </FilterSelect>

            <FilterSelect label="Orientation" id="orientation-select" value={orientation} onChange={setOrientation}>
              <option value="">All</option>
              <option value="horizontal">Horizontal</option>
              <option value="vertical">Vertical</option>
            </FilterSelect>
          </div>
        </form>

        {/* Trending Tags */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-7 animate-fade-in-up opacity-0" style={{ animationDelay: '0.45s' }}>
          <span className="text-xs font-medium text-slate-500 mr-1">Trending:</span>
          {TRENDING_TAGS.map((tag) => (
            <button
              key={tag.query}
              onClick={() => handleTagClick(tag.query)}
              disabled={loading}
              className="px-3.5 py-1.5 text-xs font-medium rounded-full
                         bg-white/5 border border-white/10 text-slate-300
                         hover:bg-violet-500/15 hover:border-violet-500/30 hover:text-violet-300
                         transition-all duration-200 disabled:opacity-40 cursor-pointer"
            >
              {tag.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function FilterSelect({ label, id, value, onChange, children }) {
  return (
    <div className="flex items-center gap-2">
      <label htmlFor={id} className="text-xs font-medium text-slate-500">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-surface-200 border border-white/10 text-slate-300 text-xs rounded-lg px-3 py-1.5
                   focus:outline-none focus:border-violet-500/40 transition-colors cursor-pointer"
      >
        {children}
      </select>
    </div>
  );
}
