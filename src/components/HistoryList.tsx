'use strict';
import { useState, useEffect } from 'react';
import { Trash2, History as HistoryIcon, Clock } from 'lucide-react';

interface HistoryItem {
  id: string;
  singlish: string;
  sinhala: string;
  timestamp: number;
}

interface HistoryListProps {
  onSelect: (item: HistoryItem) => void;
  updateTrigger: number; // Increment to force refresh
}

export function HistoryList({ onSelect, updateTrigger }: HistoryListProps) {
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    // Load history from localStorage
    try {
      const stored = localStorage.getItem('conversion_history');
      if (stored) {
        setHistory(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to parse history', e);
    }
  }, [updateTrigger]);

  const clearHistory = () => {
    localStorage.removeItem('conversion_history');
    setHistory([]);
  };

  if (history.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <HistoryIcon className="w-8 h-8 mx-auto mb-2 opacity-20" />
        <p className="text-sm">No recent conversions</p>
      </div>
    );
  }

  return (
    <div className="mt-6 border-t pt-4">
      <div className="flex items-center justify-between mb-3 px-1">
        <h3 className="text-sm font-semibold text-gray-600 flex items-center gap-2">
          <Clock className="w-4 h-4" /> Recent
        </h3>
        <button
          onClick={clearHistory}
          className="text-xs text-red-500 hover:bg-red-50 px-2 py-1 rounded flex items-center gap-1 transition-colors"
        >
          <Trash2 className="w-3 h-3" /> Clear
        </button>
      </div>
      <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1 custom-scrollbar">
        {history.map((item) => (
          <div
            key={item.id}
            onClick={() => onSelect(item)}
            className="group p-3 rounded-lg border border-gray-100 hover:border-blue-200 bg-white hover:bg-blue-50 cursor-pointer transition-all duration-200 shadow-sm"
          >
            <p className="text-xs font-medium text-gray-500 truncate mb-1">{item.singlish}</p>
            <p className="text-sm text-gray-800 font-sinhala truncate">{item.sinhala}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
