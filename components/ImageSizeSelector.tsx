import React from 'react';
import { ImageSize } from '../types';

interface ImageSizeSelectorProps {
  selectedSize: ImageSize;
  onSelect: (size: ImageSize) => void;
  disabled?: boolean;
}

const sizes: ImageSize[] = ['1K', '2K', '4K'];

const ImageSizeSelector: React.FC<ImageSizeSelectorProps> = ({
  selectedSize,
  onSelect,
  disabled = false,
}) => {
  return (
    <div className="flex flex-wrap gap-4">
      {sizes.map((size) => (
        <label
          key={size}
          className={`
            relative flex items-center justify-center p-3 rounded-md border cursor-pointer
            ${selectedSize === size
              ? 'bg-indigo-600 text-white border-indigo-600 shadow-md'
              : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'}
            ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
          `}
        >
          <input
            type="radio"
            name="image-size"
            value={size}
            checked={selectedSize === size}
            onChange={() => onSelect(size)}
            className="sr-only"
            disabled={disabled}
          />
          <span className="text-sm font-medium">
            {size}
          </span>
        </label>
      ))}
    </div>
  );
};

export default ImageSizeSelector;
