
import React, { useState, useCallback } from 'react';
import { DoubtForm } from './components/DoubtForm';
import { SolutionDisplay } from './components/SolutionDisplay';
import { Loader } from './components/Loader';
import { Logo } from './components/Logo';
import { fetchTextSolution, fetchVideoSolutions } from './services/geminiService';
import type { VideoSolution } from './types';

const App: React.FC = () => {
  const [classValue, setClassValue] = useState('10');
  const [board, setBoard] = useState('CBSE');
  const [doubt, setDoubt] = useState('');
  const [textSolution, setTextSolution] = useState<string | null>(null);
  const [videoSolutions, setVideoSolutions] = useState<VideoSolution[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async (event: React.FormEvent) => {
    event.preventDefault();
    if (!doubt.trim()) {
      setError('Please enter your doubt.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setTextSolution(null);
    setVideoSolutions([]);

    try {
      const [textRes, videoRes] = await Promise.all([
        fetchTextSolution(classValue, board, doubt),
        fetchVideoSolutions(classValue, board, doubt)
      ]);

      setTextSolution(textRes);
      setVideoSolutions(videoRes);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch solutions. Please check your API key and try again.');
    } finally {
      setIsLoading(false);
    }
  }, [classValue, board, doubt]);

  return (
    <div className="min-h-screen font-sans text-slate-800 flex flex-col items-center p-4 sm:p-6">
      <header className="w-full max-w-4xl mx-auto flex items-center justify-center sm:justify-start mb-6">
        <Logo />
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 ml-4">Home Tutor AI</h1>
      </header>

      <main className="w-full max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-6 sm:p-8">
        <DoubtForm
          classValue={classValue}
          setClassValue={setClassValue}
          board={board}
          setBoard={setBoard}
          doubt={doubt}
          setDoubt={setDoubt}
          onSubmit={handleSubmit}
          isLoading={isLoading}
        />

        {error && (
          <div className="mt-6 p-4 bg-red-100 border border-red-300 text-red-800 rounded-lg">
            <strong>Error:</strong> {error}
          </div>
        )}

        {isLoading && <Loader />}
        
        {!isLoading && (textSolution || videoSolutions.length > 0) && (
          <SolutionDisplay
            textSolution={textSolution}
            videoSolutions={videoSolutions}
          />
        )}
      </main>
       <footer className="w-full max-w-4xl mx-auto mt-8 text-center text-slate-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Home Tutor AI. Your personal AI learning assistant.</p>
      </footer>
    </div>
  );
};

export default App;
