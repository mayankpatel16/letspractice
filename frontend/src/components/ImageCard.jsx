export default function ImageCard({ image, index, onPreview }) {
  const preview = image.assets?.preview || image.assets?.large_thumb || image.assets?.small_thumb;
  const previewUrl = preview?.url || '';
  const description = image.description || 'Untitled Image';
  const keywords = (image.keywords || []).slice(0, 6);

  return (
    <div
      className="image-card glass-card overflow-hidden group cursor-pointer opacity-0 animate-fade-in-up"
      style={{ animationDelay: `${Math.min(index * 0.05, 0.6)}s` }}
      onClick={() => onPreview(image)}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-surface-100">
        {previewUrl ? (
          <img
            src={previewUrl}
            alt={description}
            loading="lazy"
            className="image-card-img w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-surface-100">
            <svg className="w-12 h-12 text-slate-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="3" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="M21 15l-5-5L5 21" />
            </svg>
          </div>
        )}

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent
                        opacity-0 group-hover:opacity-100 transition-opacity duration-300
                        flex items-end p-4">
          <span className="text-white text-xs font-medium flex items-center gap-1.5">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="12" cy="12" r="3" />
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            </svg>
            Preview
          </span>
        </div>

        {/* Image Type Badge */}
        {image.image_type && (
          <span className="absolute top-3 right-3 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider
                           rounded-md bg-black/50 backdrop-blur-sm text-white/80 border border-white/10">
            {image.image_type}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Description */}
        <p className="text-sm font-medium text-slate-200 line-clamp-2 mb-3 leading-relaxed group-hover:text-white transition-colors">
          {description}
        </p>

        {/* Keywords */}
        {keywords.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {keywords.map((kw, i) => (
              <span key={i} className="keyword-chip text-[10px]">
                {kw}
              </span>
            ))}
            {image.keywords && image.keywords.length > 6 && (
              <span className="keyword-chip text-[10px] !bg-white/5 !text-slate-500 !border-white/10">
                +{image.keywords.length - 6}
              </span>
            )}
          </div>
        )}

        {/* Download Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onPreview(image);
          }}
          className="w-full gradient-btn flex items-center justify-center gap-2 py-2.5 rounded-xl
                     text-white text-xs font-semibold cursor-pointer"
        >
          <span className="relative z-10 flex items-center gap-2">
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download
          </span>
        </button>
      </div>
    </div>
  );
}
