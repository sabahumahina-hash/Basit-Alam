
import React, { useState } from 'react';
import type { VideoSolution } from '../types';

interface SolutionDisplayProps {
  textSolution: string | null;
  videoSolutions: VideoSolution[];
}

type Tab = 'text' | 'video';

// Utility to extract YouTube video ID from various URL formats
const getYouTubeId = (url: string): string | null => {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
}

export const SolutionDisplay: React.FC<SolutionDisplayProps> = ({ textSolution, videoSolutions }) => {
  const [activeTab, setActiveTab] = useState<Tab>('text');

  return (
    <div className="mt-8 border-t border-slate-200 pt-6">
      <div className="mb-4 border-b border-slate-200">
        <nav className="-mb-px flex space-x-6" aria-label="Tabs">
          <button
            onClick={() => setActiveTab('text')}
            className={`${
              activeTab === 'text'
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
            } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors`}
          >
            Text Solution
          </button>
          {videoSolutions.length > 0 && (
            <button
              onClick={() => setActiveTab('video')}
              className={`${
                activeTab === 'video'
                  ? 'border-indigo-500 text-indigo-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors`}
            >
              Video Solutions ({videoSolutions.length})
            </button>
          )}
        </nav>
      </div>

      <div>
        {activeTab === 'text' && textSolution && (
          <div className="prose prose-indigo max-w-none p-4 bg-slate-50 rounded-lg">
             <div dangerouslySetInnerHTML={{ __html: textSolution.replace(/\n/g, '<br />') }} />
          </div>
        )}
        {activeTab === 'video' && videoSolutions.length > 0 && (
          <div className="space-y-6">
            {videoSolutions.map((video, index) => {
              const videoId = getYouTubeId(video.uri);
              return videoId ? (
                <div key={index} className="bg-slate-50 p-4 rounded-lg shadow-sm">
                  <h3 className="font-semibold text-lg mb-2 text-slate-800">{video.title}</h3>
                  <div className="aspect-w-16 aspect-h-9">
                     <iframe
                        src={`https://www.youtube.com/embed/${videoId}`}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        title={video.title}
                        className="w-full h-full rounded-md"
                        style={{aspectRatio: '16/9'}}
                      ></iframe>
                  </div>
                </div>
              ) : null;
            })}
          </div>
        )}
      </div>
    </div>
  );
};
