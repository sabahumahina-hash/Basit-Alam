
import React from 'react';
import { INDIAN_BOARDS } from '../constants';

interface DoubtFormProps {
  classValue: string;
  setClassValue: (value: string) => void;
  board: string;
  setBoard: (value: string) => void;
  doubt: string;
  setDoubt: (value: string) => void;
  onSubmit: (event: React.FormEvent) => void;
  isLoading: boolean;
}

export const DoubtForm: React.FC<DoubtFormProps> = ({
  classValue,
  setClassValue,
  board,
  setBoard,
  doubt,
  setDoubt,
  onSubmit,
  isLoading,
}) => {
  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="class" className="block text-sm font-medium text-slate-700 mb-1">
            Your Class
          </label>
          <input
            type="text"
            id="class"
            value={classValue}
            onChange={(e) => setClassValue(e.target.value)}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            placeholder="e.g., 10 or 12th"
            required
          />
        </div>
        <div>
          <label htmlFor="board" className="block text-sm font-medium text-slate-700 mb-1">
            Your Board
          </label>
          <select
            id="board"
            value={board}
            onChange={(e) => setBoard(e.target.value)}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition bg-white"
            required
          >
            {INDIAN_BOARDS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="doubt" className="block text-sm font-medium text-slate-700 mb-1">
          Enter your doubt or question
        </label>
        <textarea
          id="doubt"
          value={doubt}
          onChange={(e) => setDoubt(e.target.value)}
          rows={6}
          className="w-full px-4 py-2 border border-slate-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
          placeholder="For example: Explain Newton's third law with real-world examples."
          required
        ></textarea>
      </div>
      <div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex justify-center items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Getting Solutions...
            </>
          ) : (
            'Get Solutions'
          )}
        </button>
      </div>
    </form>
  );
};
