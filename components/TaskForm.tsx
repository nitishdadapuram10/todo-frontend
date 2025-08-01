'use client';

import Link from 'next/link';
import { useState, FormEvent } from 'react';

export interface Task {
  id?: number;
  title: string;
  color: string;
}

interface Props {
  initial?: Partial<Task>;
  onSubmit: (data: Task) => Promise<void>;
}

const COLORS = [
  { name: 'red',    hex: '#EF4444' },
  { name: 'orange', hex: '#F97316' },
  { name: 'yellow', hex: '#FACC15' },
  { name: 'green',  hex: '#4ADE80' },
  { name: 'blue',   hex: '#3B82F6' },
  { name: 'indigo', hex: '#6366F1' },
  { name: 'purple', hex: '#A855F7' },
  { name: 'pink',   hex: '#EC4899' },
  { name: 'amber',  hex: '#C79954' },
];

export default function TaskForm({ initial = {}, onSubmit }: Props) {
  const [title, setTitle] = useState(initial.title || '');
  const [color, setColor] = useState(initial.color || COLORS[0].name);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Client-side validation
  const validateForm = () => {
    if (!title.trim()) {
      setError('Title is required');
      return false;
    }
    if (title.length > 200) {
      setError('Title must be less than 200 characters');
      return false;
    }
    if (!color) {
      setError('Please select a color');
      return false;
    }
    setError(null);
    return true;
  };

  const handle = async (e: FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setLoading(true);
    setError(null);
    
    try {
      await onSubmit({ title: title.trim(), color });
    } catch (error: any) {
      console.error('Error submitting task:', error);
      
      // Handle different types of errors
      if (error.response?.status === 400) {
        const errorData = error.response.data;
        if (errorData.details && Array.isArray(errorData.details)) {
          setError(errorData.details.join(', '));
        } else {
          setError(errorData.error || 'Invalid input. Please check your data.');
        }
      } else if (error.response?.status === 404) {
        setError('Task not found.');
      } else {
        setError('Failed to save task. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white">
      <div className="w-[736px] mx-auto py-8 px-6">
        {/* Back Button */}
        <div className="mb-8">
          <Link 
            href="/tasks" 
            className="inline-flex items-center text-gray-400 hover:text-white transition-colors"
          >
            <svg 
              width="24" 
              height="24" 
              viewBox="0 0 24 24" 
              fill="none" 
              className="mr-2"
            >
              <path 
                d="M19 12H5M12 19L5 12L12 5" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
            Back
          </Link>
        </div>

        <form onSubmit={handle} className="space-y-6">
          {/* Error Display */}
          {error && (
            <div className="bg-red-900/20 border border-red-500 text-red-300 px-4 py-3 rounded-lg">
              <p className="text-sm">{error}</p>
            </div>
          )}

          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-[#4EA8DE] mb-2">
              Title
            </label>
            <input
              type="text"
              required
              placeholder="Ex. Brush your teeth"
              value={title}
              onChange={e => setTitle(e.target.value)}
              maxLength={200}
              className="
                w-full p-4 bg-[#1A1A1A] border border-[#333]
                rounded-lg placeholder-gray-500 text-white
                focus:outline-none focus:ring-2 focus:ring-[#4EA8DE] focus:border-transparent
                transition-all duration-200
              "
            />
            <p className="text-xs text-gray-400 mt-1">
              {title.length}/200 characters
            </p>
          </div>

          {/* Color picker */}
          <div>
            <label className="block text-sm font-medium text-[#4EA8DE] mb-3">
              Color
            </label>
            <div className="flex gap-3 flex-wrap">
              {COLORS.map(({ name, hex }) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setColor(name)}
                  style={{ backgroundColor: hex }}
                  className={`
                    h-12 w-12 rounded-full
                    ring-4 ${color === name ? 'ring-white ring-opacity-60' : 'ring-transparent'}
                    hover:ring-white hover:ring-opacity-30
                    transition-all duration-200
                    transform hover:scale-110
                  `}
                />
              ))}
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading || !title.trim()}
            className="
              w-full py-4 bg-[#1E6F9F] hover:bg-[#4EA8DE] 
              text-white font-medium rounded-lg
              transition-colors duration-200 
              disabled:opacity-50 disabled:cursor-not-allowed
              flex items-center justify-center gap-2
            "
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle 
                    className="opacity-25" 
                    cx="12" 
                    cy="12" 
                    r="10" 
                    stroke="currentColor" 
                    strokeWidth="4"
                  />
                  <path 
                    className="opacity-75" 
                    fill="currentColor" 
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Saving...
              </>
            ) : (
              <>
                {initial.id ? 'Save Task' : 'Add Task'}
                <svg 
                  width="16" 
                  height="16" 
                  viewBox="0 0 16 16" 
                  fill="none"
                >
                  <path 
                    d="M7.98828 1V15M1 8H15" 
                    stroke="currentColor" 
                    strokeWidth="1.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                </svg>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}