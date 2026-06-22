import ImageCard from './ImageCard';

export default function ImageGrid({ images, onPreview }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {images.map((image, index) => (
        <ImageCard
          key={image.imageId}
          image={image}
          index={index}
          onPreview={onPreview}
        />
      ))}
    </div>
  );
}
