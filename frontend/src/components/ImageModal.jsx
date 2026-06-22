import { useEffect, useCallback } from 'react';

export default function ImageModal({ image, onClose }) {
  if (!image) return null;

  const preview = image.assets?.preview || image.assets?.huge_thumb || image.assets?.large_thumb;
  const previewUrl = preview?.url || '';
  const description = image.description || 'Untitled Image';
  const keywords = image.keywords || [];
  const contributor = image.contributor || {};
  const shutterstockUrl = `https://www.shutterstock.com/image-photo/${image.id}`;

  // Determine best download URL available
  const downloadAsset = image.assets?.huge_thumb || image.assets?.preview || image.assets?.large_thumb;
  const downloadUrl = downloadAsset?.url || '';

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape') onClose();
  }, [onClose]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [handleKeyDown]);

  const handleDownload = async (e) => {
    e.preventDefault();
    if (!downloadUrl) {
      window.open(shutterstockUrl, '_blank');
      return;
    }
    try {
      const response = await fetch(downloadUrl);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `shutterstock_${image.id}.jpg`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {
      window.open(downloadUrl, '_blank');
    }
  };

  return (
    <div className="modal-overlay fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Panel */}
      <div className="modal-panel relative z-10 w-full max-w-5xl max-h-[90vh] overflow-y-auto
                      bg-surface-50 border border-white/10 rounded-2xl shadow-2xl shadow-violet-500/5">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 flex items-center justify-center
                     rounded-full bg-white/5 border border-white/10 text-slate-400
                     hover:bg-white/10 hover:text-white transition-all cursor-pointer"
          aria-label="Close preview"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="flex flex-col lg:flex-row">
          {/* Image Preview */}
          <div className="lg:w-3/5 bg-black/30 flex items-center justify-center p-6 lg:p-8">
            {previewUrl ? (
              <img
                src={previewUrl}
                alt={description}
                className="max-w-full max-h-[60vh] object-contain rounded-lg shadow-lg"
              />
            ) : (
              <div className="w-full aspect-video flex items-center justify-center bg-surface-100 rounded-lg">
                <svg className="w-20 h-20 text-slate-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <rect x="3" y="3" width="18" height="18" rx="3" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <path d="M21 15l-5-5L5 21" />
                </svg>
              </div>
            )}
          </div>

          {/* Details Panel */}
          <div className="lg:w-2/5 p-6 lg:p-8 border-t lg:border-t-0 lg:border-l border-white/5">
            {/* Description */}
            <h3 className="text-lg font-semibold text-white leading-snug mb-6">
              {description}
            </h3>

            {/* Info Grid */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <InfoCard label="Image ID" value={image.id} />
              <InfoCard label="Type" value={image.image_type || image.media_type || 'photo'} />
              <InfoCard label="Contributor" value={contributor.id || 'Unknown'} />
              <InfoCard label="Aspect" value={image.aspect ? Number(image.aspect).toFixed(2) : 'N/A'} />
            </div>

            {/* Keywords */}
            {keywords.length > 0 && (
              <div className="mb-6">
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
                    <line x1="7" y1="7" x2="7.01" y2="7" />
                  </svg>
                  Keywords ({keywords.length})
                </h4>
                <div className="flex flex-wrap gap-1.5 max-h-40 overflow-y-auto pr-1">
                  {keywords.map((kw, i) => (
                    <span key={i} className="keyword-chip">
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="space-y-3 pt-2">
              <button
                onClick={handleDownload}
                className="w-full gradient-btn flex items-center justify-center gap-2.5 py-3 rounded-xl
                           text-white font-semibold text-sm cursor-pointer"
              >
                <span className="relative z-10 flex items-center gap-2.5">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  Download Image
                </span>
              </button>

              <a
                href={shutterstockUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl
                           bg-white/5 border border-white/10 text-slate-300 text-sm font-medium
                           hover:bg-white/10 hover:text-white transition-all"
              >
                View on Shutterstock
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoCard({ label, value }) {
  return (
    <div className="bg-white/3 rounded-lg p-3 border border-white/5">
      <span className="block text-[10px] font-medium text-slate-500 uppercase tracking-wider mb-1">
        {label}
      </span>
      <span className="block text-sm font-semibold text-slate-200 truncate">
        {value}
      </span>
    </div>
  );
}
