import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface ToneToggleProps {
  tone: 'formal' | 'casual';
  setTone: (tone: 'formal' | 'casual') => void;
  className?: string;
}

export function ToneToggle({ tone, setTone, className }: ToneToggleProps) {
  return (
    <div className={twMerge("flex items-center space-x-2 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg", className)}>
      <button
        onClick={() => setTone('casual')}
        className={clsx(
          "px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200",
          tone === 'casual'
            ? "bg-white dark:bg-gray-700 text-blue-600 shadow-sm"
            : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
        )}
      >
        Casual
      </button>
      <button
        onClick={() => setTone('formal')}
        className={clsx(
          "px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200",
          tone === 'formal'
            ? "bg-white dark:bg-gray-700 text-blue-600 shadow-sm"
            : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
        )}
      >
        Formal
      </button>
    </div>
  );
}
