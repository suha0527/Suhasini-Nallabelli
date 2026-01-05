import React from 'react';
import { GeneratedImageData } from '../types';

interface ImageDisplayProps {
  imageData: GeneratedImageData | null;
  loading: boolean;
  error: string | null;
}

const ImageDisplay: React.FC<ImageDisplayProps> = ({ imageData, loading, error }) => {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center bg-gray-50 p-6 rounded-lg min-h-[250px] text-gray-500">
        <p className="text-center">Generating your image...</p>
        <p className="text-sm mt-2">This might take a few moments.</p>
        <p className="text-xs text-gray-400 mt-1">Video generation can take a few minutes, so this may also take some time for complex prompts.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center bg-red-100 text-red-700 p-4 rounded-lg min-h-[250px]">
        <p className="text-center">Error: {error}</p>
      </div>
    );
  }

  if (!imageData || !imageData.imageUrl) {
    return (
      <div className="flex items-center justify-center bg-gray-50 text-gray-500 p-6 rounded-lg min-h-[250px]">
        <p className="text-center">Your generated image will appear here.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center bg-gray-50 p-6 rounded-lg">
      <img
        src={imageData.imageUrl}
        alt="Generated image"
        className="max-w-full h-auto rounded-lg shadow-md mb-4"
        onLoad={(e) => {
          const img = e.target as HTMLImageElement;
          img.style.maxWidth = '100%';
          img.style.height = 'auto';
        }}
      />
      {imageData.imageText && (
        <p className="text-gray-700 text-center italic mt-2">"{imageData.imageText}"</p>
      )}
    </div>
  );
};

export default ImageDisplay;
