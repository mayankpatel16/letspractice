import { useState, useRef } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import ImageGrid from './components/ImageGrid';
import ImageModal from './components/ImageModal';
import Pagination from './components/Pagination';
import { LoadingState, ErrorState, EmptyState } from './components/States';
import { useImageSearch } from './hooks/useImageSearch';

export default function App() {
  const {
    images,
    loading,
    error,
    query,
    page,
    totalCount,
    totalPages,
    searchPerformed,
    search,
    nextPage,
    prevPage,
  } = useImageSearch();

  const [selectedImage, setSelectedImage] = useState(null);
  const [searchOptions, setSearchOptions] = useState({});
  const resultsRef = useRef(null);

  const handleSearch = (searchQuery, options = {}) => {
    setSearchOptions(options);
    search(searchQuery, options);

    // Scroll to results after a short delay
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 300);
  };

  const handleNextPage = () => {
    nextPage(query, searchOptions);
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handlePrevPage = () => {
    prevPage(query, searchOptions);
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen relative">
      {/* Ambient Background Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full
                        bg-violet-600/8 blur-[120px] animate-float" />
        <div className="absolute top-[30%] right-[-15%] w-[600px] h-[600px] rounded-full
                        bg-cyan-500/6 blur-[140px] animate-float-slow" />
        <div className="absolute bottom-[-10%] left-[30%] w-[400px] h-[400px] rounded-full
                        bg-purple-600/5 blur-[100px] animate-float" style={{ animationDelay: '3s' }} />
      </div>

      {/* Header */}
      <Header resultCount={totalCount} />

      {/* Search Section */}
      <SearchBar onSearch={handleSearch} loading={loading} />

      {/* Results Area */}
      <div ref={resultsRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {/* Loading */}
        {loading && <LoadingState />}

        {/* Error */}
        {!loading && error && (
          <ErrorState
            message={error}
            onRetry={() => search(query, searchOptions)}
          />
        )}

        {/* Empty State */}
        {!loading && !error && searchPerformed && images.length === 0 && (
          <EmptyState />
        )}

        {/* Results */}
        {!loading && !error && images.length > 0 && (
          <>
            {/* Results Header */}
            <div className="flex items-center justify-between mb-6 animate-fade-in">
              <div>
                <h2 className="text-xl font-bold text-white font-display">
                  Results for "<span className="gradient-text">{query}</span>"
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  {totalCount.toLocaleString()} images found · Page {page} of {totalPages.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Image Grid */}
            <ImageGrid images={images} onPreview={setSelectedImage} />

            {/* Pagination */}
            <Pagination
              page={page}
              totalPages={totalPages}
              onPrev={handlePrevPage}
              onNext={handleNextPage}
            />
          </>
        )}
      </div>

      {/* Image Preview Modal */}
      {selectedImage && (
        <ImageModal
          image={selectedImage}
          onClose={() => setSelectedImage(null)}
        />
      )}

      {/* Footer */}
      <footer className="border-t border-white/5 py-6 text-center">
        <p className="text-xs text-slate-600">
          Powered by <strong className="text-slate-400">Shutterstock API</strong> · Built with ❤️
        </p>
      </footer>
    </div>
  );
}
