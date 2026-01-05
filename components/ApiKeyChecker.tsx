import React from 'react';
import Button from './Button';
import LoadingSpinner from './LoadingSpinner';
import { APIKeyStatus } from '../types';

interface ApiKeyCheckerProps {
  apiKeyStatus: APIKeyStatus;
  onSelectApiKey: () => void;
  errorMessage: string | null;
}

const ApiKeyChecker: React.FC<ApiKeyCheckerProps> = ({ apiKeyStatus, onSelectApiKey, errorMessage }) => {
  return (
    <div className="min-h-[300px] flex flex-col items-center justify-center bg-gray-50 p-6 rounded-lg shadow-inner">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">API Key Required</h2>
      {apiKeyStatus === APIKeyStatus.CHECKING && (
        <>
          <LoadingSpinner />
          <p className="mt-4 text-gray-600">Checking for API key...</p>
        </>
      )}
      {apiKeyStatus === APIKeyStatus.NOT_SELECTED && (
        <>
          <p className="text-gray-700 mb-6 text-center">
            To use the advanced image generation features (Nano Banana Pro), you need to select a paid Google Cloud Project API key.
          </p>
          <Button onClick={onSelectApiKey} variant="primary">
            Select API Key
          </Button>
          <p className="text-sm text-gray-500 mt-4 text-center">
            For more details on billing, visit{' '}
            <a
              href="https://ai.google.dev/gemini-api/docs/billing"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 hover:underline"
            >
              ai.google.dev/gemini-api/docs/billing
            </a>
          </p>
        </>
      )}
      {apiKeyStatus === APIKeyStatus.ERROR && errorMessage && (
        <>
          <p className="text-red-600 mb-4 text-center">{errorMessage}</p>
          <Button onClick={onSelectApiKey} variant="primary">
            Try Selecting API Key Again
          </Button>
          <p className="text-sm text-gray-500 mt-4 text-center">
            For more details on billing, visit{' '}
            <a
              href="https://ai.google.dev/gemini-api/docs/billing"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 hover:underline"
            >
              ai.google.dev/gemini-api/docs/billing
            </a>
          </p>
        </>
      )}
    </div>
  );
};

export default ApiKeyChecker;
