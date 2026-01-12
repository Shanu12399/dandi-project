'use client';

import Sidebar from '../../components/Sidebar';
import Header from '../../components/Header';
import ValidationModal from '../../components/ValidationModal';
import { useState } from 'react';
import { SIDEBAR_WIDTH } from '@/lib/constants';
import { useApiKeyValidation } from '@/hooks/useApiKeyValidation';

export default function PlaygroundPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [sidebarHidden, setSidebarHidden] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [validationResult, setValidationResult] = useState<{
    isValid: boolean | null;
    apiData: {
      id: string;
      name: string;
      method: string;
      endpoint: string;
    } | null;
    error: string | null;
  }>({
    isValid: null,
    apiData: null,
    error: null,
  });

  const { validateApiKey, loading } = useApiKeyValidation();
  const sidebarMargin = sidebarHidden ? 0 : sidebarCollapsed ? SIDEBAR_WIDTH.COLLAPSED : SIDEBAR_WIDTH.EXPANDED;

  const handleValidate = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!apiKey.trim()) {
      setValidationResult({
        isValid: false,
        apiData: null,
        error: 'Please enter an API key',
      });
      setShowModal(true);
      return;
    }

    setValidationResult({
      isValid: null,
      apiData: null,
      error: null,
    });
    setShowModal(true);

    const result = await validateApiKey(apiKey);
    setValidationResult(result);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    // Reset validation result after a short delay to allow modal close animation
    setTimeout(() => {
      setValidationResult({
        isValid: null,
        apiData: null,
        error: null,
      });
    }, 300);
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar
        isCollapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        isHidden={sidebarHidden}
        onHide={() => setSidebarHidden(!sidebarHidden)}
      />

      <div
        className="flex-1 flex flex-col transition-all duration-300"
        style={{ marginLeft: `${sidebarMargin}px` }}
      >
        <Header />

        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-8">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">API Playground</h1>
              <p className="text-gray-600 mb-6">
                Test and validate your API keys in an interactive environment.
              </p>

              {/* API Key Validation Form */}
              <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">API Key Verification</h2>
                <form onSubmit={handleValidate} className="space-y-4">
                  <div>
                    <label htmlFor="apiKey" className="block text-sm font-medium text-gray-700 mb-2">
                      Enter API Key
                    </label>
                    <input
                      type="text"
                      id="apiKey"
                      value={apiKey}
                      onChange={(e) => setApiKey(e.target.value)}
                      placeholder="api-xxxxxxxxxxxxxxxx"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent font-mono text-sm"
                      disabled={loading}
                    />
                    <p className="mt-2 text-xs text-gray-500">
                      Enter your API key to verify its validity and view associated API details.
                    </p>
                  </div>
                  <button
                    type="submit"
                    disabled={loading || !apiKey.trim()}
                    className="w-full px-6 py-3 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        <span>Validating...</span>
                      </>
                    ) : (
                      <span>Validate API Key</span>
                    )}
                  </button>
                </form>
              </div>

              {/* Additional Info */}
              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-start">
                  <svg
                    className="w-5 h-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <div className="text-sm text-blue-800">
                    <p className="font-medium mb-1">How it works:</p>
                    <ul className="list-disc list-inside space-y-1 text-blue-700">
                      <li>Enter your API key in the field above</li>
                      <li>Click "Validate API Key" to check if it exists in the system</li>
                      <li>If valid, you'll see the associated API details</li>
                      <li>If invalid, you'll receive an error message</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      <ValidationModal
        isOpen={showModal}
        onClose={handleCloseModal}
        isValid={validationResult.isValid}
        apiData={validationResult.apiData}
        error={validationResult.error}
      />
    </div>
  );
}
