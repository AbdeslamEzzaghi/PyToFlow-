import React, { useRef } from 'react';
import Editor from 'react-simple-code-editor';
import Prism from 'prismjs';
import 'prismjs/components/prism-python';

// Custom grammar for flowchart syntax highlighting
(Prism.languages as any).flowchart = {
  'comment': {
    pattern: /(^|\s)#.*/,
    lookbehind: true
  },
  'label': /:.+/,
  'operator': /=>|->/,
  'type': {
    pattern: /(?<=\=>)\s*[a-zA-Z0-9_]+/,
    lookbehind: true,
    alias: 'keyword'
  },
  'conditional': {
    pattern: /\(([^)]+)\)/,
    inside: {
        'parameter': /\b(yes|no|right|left)\b/,
        'punctuation': /[,()]/,
    }
  },
  'variable': /^\s*[a-zA-Z0-9_]+/m,
};


interface Demo {
  name: string;
  code: string;
}

interface EditorProps {
  flowchartCode: string;
  setFlowchartCode: (code: string) => void;
  pythonCode: string;
  setPythonCode: (code: string) => void;
  demos: Demo[];
  activeDemoIndex: number;
  onDemoChange: (index: number) => void;
  mode: 'flowchart' | 'python';
  onModeChange: (mode: 'flowchart' | 'python') => void;
}

const EditorComponent: React.FC<EditorProps> = ({ 
  flowchartCode, 
  setFlowchartCode, 
  pythonCode,
  setPythonCode,
  demos, 
  activeDemoIndex, 
  onDemoChange, 
  mode, 
  onModeChange 
}) => {
  const isPythonMode = mode === 'python';
  const editorRef = useRef<any>(null);

  // Fix: Widened event type to React.KeyboardEvent and added a type guard to resolve the TypeScript error.
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && isPythonMode) {
      if (e.currentTarget instanceof HTMLTextAreaElement) {
        const target = e.currentTarget;
        const { value, selectionStart } = target;

        const lineStart = value.lastIndexOf('\n', selectionStart - 1) + 1;
        const currentLine = value.substring(lineStart, selectionStart);

        if (currentLine.trim().endsWith(':')) {
          e.preventDefault();
          
          const indentationMatch = currentLine.match(/^\s*/);
          const currentIndentation = indentationMatch ? indentationMatch[0] : '';
          const newIndentation = currentIndentation + '    '; // 4 spaces

          const textToInsert = '\n' + newIndentation;
          
          const newValue = 
            value.substring(0, selectionStart) + 
            textToInsert + 
            value.substring(selectionStart);

          setPythonCode(newValue);

          const newCursorPosition = selectionStart + textToInsert.length;
          setTimeout(() => {
            if (editorRef.current?._input) {
              editorRef.current._input.selectionStart = newCursorPosition;
              editorRef.current._input.selectionEnd = newCursorPosition;
            }
          }, 0);
        }
      }
    }
  };

  const highlightCode = (code: string, language: 'python' | 'flowchart') =>
    Prism.highlight(code, Prism.languages[language], language);

  return (
    <div className="flex flex-col bg-gray-800 rounded-lg shadow-lg overflow-hidden h-full">
      <div className="p-3 bg-gray-900/50 border-b border-gray-700">
        <div className="flex justify-between items-center mb-2">
            <div className="bg-gray-700 p-1 rounded-lg flex">
                <button
                onClick={() => onModeChange('flowchart')}
                className={`px-3 py-1 text-sm font-semibold rounded-md transition-colors duration-200 focus:outline-none ${
                    !isPythonMode ? 'bg-indigo-600 text-white shadow' : 'text-gray-300 hover:bg-gray-600'
                }`}
                >
                Flowchart Syntax
                </button>
                <button
                onClick={() => onModeChange('python')}
                className={`px-3 py-1 text-sm font-semibold rounded-md transition-colors duration-200 focus:outline-none ${
                    isPythonMode ? 'bg-indigo-600 text-white shadow' : 'text-gray-300 hover:bg-gray-600'
                }`}
                >
                Python
                </button>
            </div>
        </div>
        
        {!isPythonMode && (
          <div>
            <p className="text-sm font-semibold mb-2 text-gray-400">Examples:</p>
            <div className="flex flex-wrap gap-2">
              {demos.map((demo, index) => (
                <button
                  key={demo.name}
                  onClick={() => onDemoChange(index)}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500 ${
                    activeDemoIndex === index
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white'
                  }`}
                >
                  {demo.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      <div className="code-editor-wrapper">
        <Editor
          ref={editorRef}
          value={isPythonMode ? pythonCode : flowchartCode}
          onValueChange={code => isPythonMode ? setPythonCode(code) : setFlowchartCode(code)}
          highlight={code => highlightCode(code, isPythonMode ? 'python' : 'flowchart')}
          onKeyDown={isPythonMode ? handleKeyDown : undefined}
          className="code-editor"
          textareaClassName="code-editor-textarea"
          placeholder={isPythonMode ? "Enter Python code to generate a flowchart..." : "Enter your flowchart definition here..."}
        />
      </div>
    </div>
  );
};

export default EditorComponent;