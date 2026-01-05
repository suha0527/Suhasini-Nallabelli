import React from 'react';

interface PromptInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  disabled?: boolean;
}

const PromptInput: React.FC<PromptInputProps> = ({
  value,
  onChange,
  placeholder = 'Enter your image prompt here...',
  disabled = false,
}) => {
  return (
    <textarea
      className="w-full p-3 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 resize-y min-h-[100px] disabled:bg-gray-50 disabled:cursor-not-allowed"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      rows={4}
      disabled={disabled}
    />
  );
};

export default PromptInput;
