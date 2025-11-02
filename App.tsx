import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { DEMOS } from './constants';
import Header from './components/Header';
import Editor from './components/Editor';
import Preview from './components/Preview';
import { useDebounce } from './hooks/useDebounce';

const App: React.FC = () => {
  const [activeDemoIndex, setActiveDemoIndex] = useState(0);
  const [flowchartCode, setFlowchartCode] = useState<string>(DEMOS[0].code);
  const [pythonCode, setPythonCode] = useState<string>(`number = int(input("enter a number"))
if number >= 0:
    print("positive")
else:
    print("negative")`);
  const [mode, setMode] = useState<'flowchart' | 'python'>('flowchart');
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const debouncedPythonCode = useDebounce(pythonCode, 1000);

  const generateFlowchartFromPy = async (pyCode: string) => {
    if (!pyCode.trim()) {
      setFlowchartCode('');
      return;
    }
    setIsLoading(true);
    setApiError(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `You are an expert programmer tasked with converting Python code into a specific flowchart DSL. The goal is to represent the logic of the Python code using the flowchart syntax. Adhere strictly to the provided examples and syntax rules. Do not add any explanations, markdown formatting, or extraneous text in your output. ONLY output the flowchart DSL code.

Here is an example:
Python code:
\`\`\`python
number = int(input("enter a number"))
if number >= 0:
    print("positive")
else:
    print("negative")
\`\`\`

Flowchart DSL:
\`\`\`
st=>start: Start
e=>end: End
op1=>inputoutput: enter a number
num1=>operation: number = int(input1)
cond=>condition: number >= 0
res1=>inputoutput: positive
res2=>inputoutput: negative
st->op1->num1->cond
cond(yes)->res1->e
cond(no)->res2->e
\`\`\`

Now, convert the following Python code:
\`\`\`python
${pyCode}
\`\`\`
`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      let generatedCode = response.text;
      // Clean up the output from markdown code blocks if they exist
      generatedCode = generatedCode.replace(/```(?:[a-z]+)?\n/g, '').replace(/```/g, '').trim();

      setFlowchartCode(generatedCode);
    } catch (error) {
      console.error("Error generating flowchart:", error);
      if (error instanceof Error) {
        setApiError(`Failed to generate flowchart: ${error.message}`);
      } else {
        setApiError('An unknown error occurred while generating the flowchart.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (mode === 'python' && debouncedPythonCode) {
      generateFlowchartFromPy(debouncedPythonCode);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedPythonCode, mode]);


  const handleDemoChange = (index: number) => {
    setActiveDemoIndex(index);
    setFlowchartCode(DEMOS[index].code);
    setMode('flowchart'); // Switch back to flowchart mode when a demo is selected
  };

  const handleModeChange = (newMode: 'flowchart' | 'python') => {
    setMode(newMode);
    if(newMode === 'python') {
        // Trigger generation immediately when switching to python mode
        generateFlowchartFromPy(pythonCode);
    }
  }

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-gray-100 font-sans">
      <Header />
      <main className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-4 p-4 overflow-hidden">
        <Editor
          flowchartCode={flowchartCode}
          setFlowchartCode={setFlowchartCode}
          pythonCode={pythonCode}
          setPythonCode={setPythonCode}
          demos={DEMOS}
          activeDemoIndex={activeDemoIndex}
          onDemoChange={handleDemoChange}
          mode={mode}
          onModeChange={handleModeChange}
        />
        <Preview 
            code={flowchartCode} 
            isLoading={isLoading}
            apiError={apiError} 
        />
      </main>
    </div>
  );
};

export default App;
