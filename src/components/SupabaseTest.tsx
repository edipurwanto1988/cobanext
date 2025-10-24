'use client';

import { useState } from 'react';

export default function SupabaseTest() {
  const [testResult, setTestResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const testConnection = async () => {
    setLoading(true);
    setTestResult(null);
    
    try {
      const response = await fetch('/api/test-supabase');
      const data = await response.json();
      setTestResult(data);
    } catch (error) {
      setTestResult({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
        message: 'Gagal melakukan test koneksi'
      });
    } finally {
      setLoading(false);
    }
  };

  const testInsert = async () => {
    setLoading(true);
    setTestResult(null);
    
    try {
      const response = await fetch('/api/test-supabase', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      const data = await response.json();
      setTestResult(data);
    } catch (error) {
      setTestResult({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
        message: 'Gagal melakukan test insert'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div className="bg-white/10 backdrop-blur-md rounded-lg shadow-lg p-4 border border-white/20 max-w-sm">
        <h3 className="text-white font-semibold mb-3">Test Supabase Connection</h3>
        
        <div className="flex space-x-2 mb-3">
          <button
            onClick={testConnection}
            disabled={loading}
            className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600 disabled:opacity-50"
          >
            {loading ? 'Testing...' : 'Test Connection'}
          </button>
          <button
            onClick={testInsert}
            disabled={loading}
            className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600 disabled:opacity-50"
          >
            {loading ? 'Testing...' : 'Test Insert'}
          </button>
        </div>
        
        {testResult && (
          <div className={`text-xs p-2 rounded ${testResult.success ? 'bg-green-500/20 text-green-200' : 'bg-red-500/20 text-red-200'}`}>
            <div className="font-semibold mb-1">
              {testResult.success ? '✅ Success' : '❌ Error'}
            </div>
            <div className="mb-1">{testResult.message}</div>
            {testResult.error && (
              <div className="text-red-300">Error: {testResult.error}</div>
            )}
            {testResult.data && (
              <div className="text-green-300">
                Data: {JSON.stringify(testResult.data, null, 2)}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}