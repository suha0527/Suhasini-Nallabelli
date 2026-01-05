import React, { useState, useEffect, useCallback } from 'react';
import PromptInput from './components/PromptInput';
import ImageSizeSelector from './components/ImageSizeSelector';
import Button from './components/Button';
import ImageDisplay from './components/ImageDisplay';
import ApiKeyChecker from './components/ApiKeyChecker';
import { generateImage, checkApiKey, selectApiKey } from './services/geminiService';
import { GeneratedImageData, ImageSize, APIKeyStatus } from './types';

function App() {
  const [prompt, setPrompt] = useState<string>('A young women smiling sitting on a sunlit window seat in a cosy cafe shot on a cannon 5D mark IV soft natural warm light warm and inviting.');
  const [imageSize, setImageSize] = useState<ImageSize>('1K');
  const [generatedImageData, setGeneratedImageData] = useState<GeneratedImageData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [apiKeyStatus, setApiKeyStatus] = useState<APIKeyStatus>(APIKeyStatus.CHECKING);
  const [apiKeyErrorMessage, setApiKeyErrorMessage] = useState<string | null>(null);

  const handleCheckApiKey = useCallback(async () => {
    setApiKeyStatus(APIKeyStatus.CHECKING);
    setApiKeyErrorMessage(null);
    try {
      const status = await checkApiKey();
      setApiKeyStatus(status);
    } catch (err: any) {
      setApiKeyStatus(APIKeyStatus.ERROR);
      setApiKeyErrorMessage(`Failed to check API key: ${err.message || 'Unknown error'}`);
    }
  }, []);

  useEffect(() => {
    handleCheckApiKey();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelectApiKey = useCallback(async () => {
    setApiKeyStatus(APIKeyStatus.CHECKING);
    setApiKeyErrorMessage(null);
    try {
      const success = await selectApiKey();
      if (success) {
        setApiKeyStatus(APIKeyStatus.SELECTED);
      } else {
        setApiKeyStatus(APIKeyStatus.NOT_SELECTED);
        setApiKeyErrorMessage('API key selection was cancelled or failed.');
      }
    } catch (err: any) {
      setApiKeyStatus(APIKeyStatus.ERROR);
      setApiKeyErrorMessage(`Failed to select API key: ${err.message || 'Unknown error'}`);
    }
  }, []);

  const handleGenerateImage = useCallback(async () => {
    setError(null);
    setLoading(true);
    setGeneratedImageData(null);
    try {
      const data = await generateImage(prompt, imageSize);
      setGeneratedImageData(data);
    } catch (err: any) {
      console.error('Image generation error:', err);
      setError(err.message || 'An unexpected error occurred during image generation.');
      // If the error suggests an API key issue, prompt for re-selection.
      if (err.message && err.message.includes('API Key might be invalid or not selected')) {
        setApiKeyStatus(APIKeyStatus.NOT_SELECTED);
        setApiKeyErrorMessage(err.message);
      }
    } finally {
      setLoading(false);
    }
  }, [prompt, imageSize]);

  if (apiKeyStatus === APIKeyStatus.CHECKING || apiKeyStatus === APIKeyStatus.NOT_SELECTED || apiKeyStatus === APIKeyStatus.ERROR) {
    return (
      <ApiKeyChecker
        apiKeyStatus={apiKeyStatus}
        onSelectApiKey={handleSelectApiKey}
        errorMessage={apiKeyErrorMessage}
      />
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-extrabold text-gray-900 text-center mb-4">
        Nano Banana Pro Image Generator
      </h1>

      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
        <label htmlFor="prompt-input" className="block text-lg font-semibold text-gray-800 mb-2">
          Image Prompt
        </label>
        <PromptInput
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe the image you want to generate..."
          disabled={loading}
        />
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
        <label htmlFor="image-size-selector" className="block text-lg font-semibold text-gray-800 mb-2">
          Image Size
        </label>
        <ImageSizeSelector
          selectedSize={imageSize}
          onSelect={setImageSize}
          disabled={loading}
        />
      </div>

      <div className="sticky bottom-0 bg-white p-4 -mx-6 rounded-b-lg shadow-lg border-t border-gray-200">
        <Button
          onClick={handleGenerateImage}
          disabled={loading || !prompt.trim()}
          fullWidth
        >
          {loading ? 'Generating...' : 'Generate Image'}
        </Button>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
          Generated Image
        </h2>
        <ImageDisplay imageData={generatedImageData} loading={loading} error={error} />
      </div>
    </div>
  );
}

export default App;