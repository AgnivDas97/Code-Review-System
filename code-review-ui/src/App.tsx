import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import Editor from '@monaco-editor/react';

// Define the interface for our component state
interface ReviewData {
  code: string;
  feedback: string;
  loading: boolean;
  error?: string;
}

type CodeLanguage = 'tsx' | 'python' | 'csharp' | 'javascript';

const languageConfig: Record<CodeLanguage, { name: string; placeholder: string; filename: string; monacoLanguage: string }> = {
  tsx: { name: 'TypeScript/React', placeholder: '// Paste your TSX code here...', filename: 'INPUT_SOURCE.TSX', monacoLanguage: 'typescript' },
  python: { name: 'Python', placeholder: '# Paste your Python code here...', filename: 'INPUT_SOURCE.PY', monacoLanguage: 'python' },
  csharp: { name: '.NET/C#', placeholder: '// Paste your C# code here...', filename: 'INPUT_SOURCE.CS', monacoLanguage: 'csharp' },
  javascript: { name: 'JavaScript', placeholder: '// Paste your JavaScript code here...', filename: 'INPUT_SOURCE.JS', monacoLanguage: 'javascript' },
};

const App: React.FC = () => {
  const [data, setData] = useState<ReviewData>({
    code: '',
    feedback: '',
    loading: false,
  });
  const [language, setLanguage] = useState<CodeLanguage>('javascript');

  const handleReview = async () => {
    if (!data.code.trim()) {
      setData(prev => ({ ...prev, error: 'Please enter code to review' }));
      return;
    }
    
    setData(prev => ({ ...prev, loading: true, error: undefined }));

    try {
      const response = await fetch('http://localhost:5000/api/review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: data.code, language }),
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.statusText}`);
      }

      const result = await response.json();
      if (result.success) {
        setData(prev => ({ ...prev, feedback: result.feedback, loading: false, error: undefined }));
      } else {
        setData(prev => ({ ...prev, feedback: '', loading: false, error: result.error }));
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to connect to server';
      setData(prev => ({ 
        ...prev, 
        feedback: '', 
        loading: false, 
        error: `${errorMessage}. Make sure the backend is running on http://localhost:5000` 
      }));
    }
  };

  const handleClear = () => {
    setData({ code: '', feedback: '', loading: false, error: undefined });
  };

  const handleCopyFeedback = () => {
    if (data.feedback) {
      navigator.clipboard.writeText(data.feedback);
      alert('Feedback copied to clipboard!');
    }
  };

  const handleExportMarkdown = () => {
    if (data.feedback) {
      const content = `# Code Review Report\n\n**Language:** ${language}\n**Date:** ${new Date().toLocaleString()}\n\n## Original Code\n\`\`\`${language}\n${data.code}\n\`\`\`\n\n## Review Feedback\n\n${data.feedback}`;
      const blob = new Blob([content], { type: 'text/markdown' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `code-review-${Date.now()}.md`;
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="flex flex-col text-slate-200">
      {/* Header */}
      <header className="px-8 py-4 border-b border-slate-800 bg-[#161b22] flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">AI Code Reviewer</h1>
            <p className="text-xs text-slate-400">{languageConfig[language].name}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={handleClear}
            disabled={data.loading || !data.code}
            className="bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 disabled:cursor-not-allowed px-4 py-2 rounded-md font-semibold transition-all text-sm"
            title="Clear code"
          >
            Clear
          </button>
          <button
            onClick={handleReview}
            disabled={data.loading}
            className="bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 px-6 py-2 rounded-md font-semibold transition-all flex items-center gap-2"
          >
            {data.loading ? (
              <>
                <div className="animate-spin h-4 w-4 border-2 border-white/30 border-t-white rounded-full" />
                Reviewing...
              </>
            ) : (
              'Run Audit'
            )}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 grid grid-cols-1 md:grid-cols-2 overflow-hidden">
        {/* Editor Box */}
        <div className="flex flex-col border-r border-slate-800">
          <div className="bg-[#0d1117] px-4 py-2 text-xs font-mono text-slate-500 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span>{languageConfig[language].filename}</span>
              <span className="text-slate-600">Lines: {data.code.split('\n').length} | Chars: {data.code.length}</span>
            </div>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as CodeLanguage)}
              className="bg-slate-800 text-slate-200 px-3 py-1 rounded text-xs border border-slate-700 hover:border-slate-600 focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
            >
              <option value="javascript">JavaScript</option>
              <option value="tsx">TypeScript/React</option>
              <option value="python">Python</option>
              <option value="csharp">.NET/C#</option>
            </select>
          </div>
          <div style={{height: 'calc(100vh - 120px)'}}>
          <Editor
            value={data.code}
            onChange={(value) => setData(prev => ({ ...prev, code: value || '', error: undefined }))}
            language={languageConfig[language].monacoLanguage}
            theme="vs-dark"
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              fontFamily: '"Fira Code", "Courier New", monospace',
              tabSize: 2,
              wordWrap: 'on',
              lineNumbers: 'on',
              automaticLayout: true,
            }}
          />
          </div>
        </div>

        {/* Feedback Box */}
        <div className="flex flex-col bg-[#090c10]" style={{height: 'calc(100vh - 90px)'}}>
          <div className="bg-[#090c10] px-4 py-2 text-xs font-mono text-slate-500 border-b border-slate-800 flex items-center justify-between">
            <span>AI_FEEDBACK.MD</span>
            {data.feedback && (
              <div className="flex gap-2">
                <button
                  onClick={handleCopyFeedback}
                  className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition-colors"
                  title="Copy feedback"
                >
                  📋 Copy
                </button>
                <button
                  onClick={handleExportMarkdown}
                  className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition-colors"
                  title="Export as markdown"
                >
                  📥 Export
                </button>
              </div>
            )}
          </div>
          <div className={`flex-1 p-6 overflow-auto`} style={{height: '100%'}}>
            {data.error && (
              <div className="mb-4 p-4 bg-red-900/30 border border-red-700/50 rounded text-red-200 text-sm">
                ⚠️ {data.error}
              </div>
            )}
            {data.loading ? (
              <div className="space-y-4 animate-pulse">
                <div className="h-4 bg-slate-800 rounded w-3/4"></div>
                <div className="h-4 bg-slate-800 rounded w-full"></div>
                <div className="h-4 bg-slate-800 rounded w-5/6"></div>
                <div className="h-4 bg-slate-800 rounded w-4/5"></div>
              </div>
            ) : (
              <div className="prose prose-invert max-w-none">
                {data.feedback ? (
                  <ReactMarkdown
                    components={{
                      h1: (props) => <h1 className="text-2xl font-bold text-blue-400 mb-4" {...props} />,
                      h2: (props) => <h2 className="text-xl font-bold text-blue-300 mb-3 mt-4" {...props} />,
                      h3: (props) => <h3 className="text-lg font-semibold text-blue-200 mb-2 mt-3" {...props} />,
                      p: (props) => <p className="mb-3 text-slate-300 leading-relaxed" {...props} />,
                      ul: (props) => <ul className="list-disc list-inside mb-3 text-slate-300 space-y-2" {...props} />,
                      ol: (props) => <ol className="list-decimal list-inside mb-3 text-slate-300 space-y-2" {...props} />,
                      li: (props) => <li className="ml-2" {...props} />,
                      code: (props) => (
                        <code className="bg-slate-800 px-2 py-1 rounded text-yellow-300 font-mono text-sm" {...props} />
                      ),
                      pre: (props) => <pre className="bg-slate-900 p-4 rounded-lg overflow-x-auto mb-3 border border-slate-700" {...props} />,
                      blockquote: (props) => <blockquote className="border-l-4 border-blue-500 pl-4 italic text-slate-400 mb-3" {...props} />,
                      a: (props) => <a className="text-blue-400 hover:text-blue-300 underline" {...props} />,
                      strong: (props) => <strong className="text-slate-100 font-bold" {...props} />,
                      em: (props) => <em className="text-slate-400 italic" {...props} />,
                    }}
                  >
                    {data.feedback}
                  </ReactMarkdown>
                ) : (
                  <p className="text-slate-500 text-center py-12">
                    {data.code ? '✏️ Click "Run Audit" to get AI feedback' : '👈 Start by pasting code in the editor'}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;