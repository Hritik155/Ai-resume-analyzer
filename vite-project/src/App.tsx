import { useState } from 'react';
import './App.css';
import { FileUpload } from './components/FileUpload';
import { Dashboard } from './components/Dashboard';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorMessage } from './components/ErrorMessage';
import { analyzeResumeFile } from './api/resumeApi';
import type { ResumeAnalysis } from './types';

function App() {
  const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileSelect = async (file: File) => {
    setSelectedFile(file);
    setLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const result = await analyzeResumeFile(file);
      setAnalysis(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Analysis failed');
    } finally {
      setLoading(false);
    }
  };

  const handleRetry = () => {
    if (selectedFile) {
      handleFileSelect(selectedFile);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎯 AI Resume Analyzer</h1>
        <p>Get instant ATS score and skill gap analysis</p>
      </header>

      <main className="app-main">
        <FileUpload onFileSelect={handleFileSelect} disabled={loading} />

        {loading && <LoadingSpinner />}
        {error && <ErrorMessage message={error} onRetry={handleRetry} />}
        {analysis && <Dashboard analysis={analysis} />}
      </main>
    </div>
  );
}

export default App;
