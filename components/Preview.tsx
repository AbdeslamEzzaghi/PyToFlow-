import React, { useEffect, useRef, useState } from 'react';
import { useDebounce } from '../hooks/useDebounce';

declare global {
  interface Window {
    flowchart: any;
  }
}

interface PreviewProps {
  code: string;
  isLoading: boolean;
  apiError: string | null;
}

const flowchartOptions = {
    'x': 0,
    'y': 0,
    'line-width': 2,
    'line-length': 40,
    'text-margin': 10,
    'font-size': 14,
    'font-family': 'Inter, sans-serif',
    'font-weight': '500',
    'font-color': '#E5E7EB',
    'line-color': '#9CA3AF',
    'element-color': '#9CA3AF',
    'fill': '#374151',
    'yes-text': 'Yes',
    'no-text': 'No',
    'arrow-end': 'block',
    'scale': 1,
    'symbols': {
      'start': {
        'font-color': '#E5E7EB',
        'element-color': '#16A34A',
        'fill': '#10B981',
        'font-weight': 'bold',
      },
      'end': {
        'font-color': '#E5E7EB',
        'element-color': '#DC2626',
        'fill': '#EF4444',
        'font-weight': 'bold',
      },
      'condition': {
        'font-color': '#E5E7EB',
        'element-color': '#6366F1',
        'fill': '#4F46E5'
      }
    },
    'flowstate' : {
      'past' : { 'fill' : '#4B5563', 'font-size' : 12},
      'current' : {'fill' : '#FBBF24', 'font-color' : '#1F2937', 'font-weight': 'bold'},
      'future' : { 'fill' : '#1F2937'},
      'request' : { 'fill' : '#60A5FA'},
      'invalid': {'fill' : '#71717A'},
      'approved' : { 'fill' : '#34D399', 'font-size' : 12, 'yes-text' : 'OK', 'no-text' : 'N/A' },
      'rejected' : { 'fill' : '#F87171', 'font-size' : 12, 'yes-text' : 'N/A', 'no-text' : 'FAIL' }
    }
};

const Preview: React.FC<PreviewProps> = ({ code, isLoading, apiError }) => {
  const diagramRef = useRef<HTMLDivElement>(null);
  const [parsingError, setParsingError] = useState<string | null>(null);
  const debouncedCode = useDebounce(code, 300);

  useEffect(() => {
    if (!diagramRef.current || typeof window.flowchart === 'undefined') {
      return;
    }

    diagramRef.current.innerHTML = '';
    setParsingError(null);

    if (!debouncedCode.trim()) {
        return;
    }

    try {
      const diagram = window.flowchart.parse(debouncedCode);
      diagram.drawSVG(diagramRef.current, flowchartOptions);
    } catch (e) {
      if (e instanceof Error) {
        console.error('Flowchart parsing error:', e);
        setParsingError(`Error parsing flowchart syntax: ${e.message}`);
      } else {
        setParsingError('An unknown error occurred while parsing the flowchart.');
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedCode]);

  const error = apiError || parsingError;

  return (
    <div className="flex flex-col bg-gray-800 rounded-lg shadow-lg h-full overflow-auto">
      <div className="p-4 border-b border-gray-700 flex-shrink-0">
        <h2 className="text-lg font-semibold text-gray-300">Preview</h2>
      </div>
      {error && (
        <div className="m-4 p-3 bg-red-900/50 text-red-200 border border-red-700 rounded-md text-sm flex-shrink-0">
          <p className="font-bold">Oops, something's not right!</p>
          <pre className="mt-2 whitespace-pre-wrap font-mono text-xs">{error}</pre>
        </div>
      )}
      <div
        ref={diagramRef}
        className="flex-grow p-4 flex items-center justify-center min-h-[300px] relative"
      >
        {isLoading && (
            <div className="absolute inset-0 bg-gray-800 bg-opacity-75 flex flex-col items-center justify-center z-10">
                <svg className="animate-spin h-8 w-8 text-indigo-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <p className="mt-4 text-gray-300">Generating flowchart from Python...</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default Preview;
