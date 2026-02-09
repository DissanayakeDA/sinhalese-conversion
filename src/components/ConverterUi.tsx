'use client';

import { useState, useRef, useEffect } from 'react';
import { Loader2, Copy, X, Check, Globe } from 'lucide-react';
import { clsx } from 'clsx';
import { ToneToggle } from './ToneToggle';
import { HistoryList } from './HistoryList';

import { useDebounce } from '@/hooks/useDebounce';

export function ConverterUi() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [tone, setTone] = useState<'formal' | 'casual'>('casual');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [updateHistory, setUpdateHistory] = useState(0);

  // Debounce input to prevent API spam (1200ms delay to stay within free tier limits)
  const debouncedInput = useDebounce(input, 1200);
  const debouncedTone = useDebounce(tone, 1200);

  const handleConvert = async (textToConvert: string) => {
    if (!textToConvert.trim()) {
      setOutput('');
      return;
    }
    
    setLoading(true);
    setError(null);
    // Note: We don't clear output here to prevent flickering

    try {
      const res = await fetch('/api/convert', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: textToConvert, tone }),
      });

      const data = await res.json();

      if (res.status === 429) {
        throw new Error("You're typing too fast! Free AI quota exceeded. Please wait a moment.");
      }

      if (!res.ok) {
        throw new Error(data.error || 'Failed to convert');
      }

      setOutput(data.sinhala);
      saveToHistory(textToConvert, data.sinhala);
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  // Real-time conversion effect
  useEffect(() => {
    if (debouncedInput) {
      handleConvert(debouncedInput);
    } else {
      setOutput('');
    }
  }, [debouncedInput, debouncedTone]);

  const handleClear = () => {
    setInput('');
    setOutput('');
    setError(null);
  };

  const handleCopy = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const saveToHistory = (singlish: string, sinhala: string) => {
    try {
      const stored = localStorage.getItem('conversion_history');
      let history = stored ? JSON.parse(stored) : [];
      
      // Avoid duplicates at the top
      if (history.length > 0 && history[0].singlish === singlish) return;

      const newItem = {
        id: Date.now().toString(),
        singlish,
        sinhala,
        timestamp: Date.now(),
      };
      
      history = [newItem, ...history].slice(0, 10);
      localStorage.setItem('conversion_history', JSON.stringify(history));
      setUpdateHistory(prev => prev + 1);
    } catch (e) {
      console.error("Failed to save history", e);
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-6 min-h-[500px]">
      {/* Left Panel: Input */}
      <div className="flex-1 flex flex-col bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="bg-gray-50 dark:bg-gray-900/50 p-4 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
          <span className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Singlish Input</span>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400 font-mono">{input.length}/1000</span>
            {input && (
              <button onClick={handleClear} className="text-gray-400 hover:text-red-500 transition-colors p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type here in Singlish (e.g., 'oyata kohomada?')..."
          className="flex-1 w-full p-6 bg-transparent resize-none focus:outline-none text-lg leading-relaxed text-gray-800 dark:text-gray-200 placeholder-gray-300 dark:placeholder-gray-600 font-sans"
        />
        <div className="p-4 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-100 dark:border-gray-700 flex justify-between items-center">
          <div className="flex flex-col sm:flex-row gap-4 items-center w-full">
            <ToneToggle tone={tone} setTone={setTone} />
            <div className="ml-auto text-xs text-gray-400 italic">
              {loading ? 'Typing...' : 'Auto-converting'}
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel: Output & History */}
      <div className="flex-1 flex flex-col gap-4">
        {/* Output Area */}
        <div className="flex-1 min-h-[300px] flex flex-col bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden relative group">
          <div className="bg-gray-50 dark:bg-gray-900/50 p-4 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
            <span className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Sinhala Output</span>
            <button
              onClick={handleCopy}
              disabled={!output}
              className={clsx(
                "text-xs px-3 py-1.5 rounded-md flex items-center gap-1.5 transition-all text-gray-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 disabled:opacity-30",
                copied && "text-green-600 bg-green-50 hover:bg-green-50 hover:text-green-600"
              )}
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          <div className="flex-1 relative p-6">
            {loading ? (
              <div className="absolute inset-0 flex items-center justify-center bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm z-10">
                <div className="flex flex-col items-center">
                  <Loader2 className="w-8 h-8 text-blue-500 animate-spin mb-2" />
                  <span className="text-sm text-gray-400">Generative AI is thinking...</span>
                </div>
              </div>
            ) : null}

            {error ? (
              <div className="text-red-500 p-4 bg-red-50 dark:bg-red-900/10 rounded-lg text-sm flex items-start gap-2">
                 <span className="mt-0.5">⚠️</span> {error}
              </div>
            ) : output ? (
              <div className="prose prose-lg dark:prose-invert max-w-none font-sinhala leading-loose text-gray-800 dark:text-gray-100 text-2xl">
                {output}
              </div>
            ) : (
              <div className="h-full flex items-center justify-center text-gray-300 dark:text-gray-600 select-none">
                Translations will appear here
              </div>
            )}
          </div>
        </div>

        {/* Recent History Component */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-4">
             <HistoryList onSelect={(item) => { setInput(item.singlish); setOutput(item.sinhala); }} updateTrigger={updateHistory} />
        </div>
      </div>
    </div>
  );
}
