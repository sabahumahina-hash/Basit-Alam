
import React from 'react';

export const Loader: React.FC = () => {
  return (
    <div className="mt-8 flex flex-col items-center justify-center space-y-4">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      <p className="text-slate-600 font-medium">
        Your AI Tutor is thinking... This may take a moment.
      </p>
    </div>
  );
};
