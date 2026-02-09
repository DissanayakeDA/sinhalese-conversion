import { ConverterUi } from '@/components/ConverterUi';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-[#0a0a0a] bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] dark:bg-[radial-gradient(#1a1a1a_1px,transparent_1px)]">
      <div className="max-w-5xl mx-auto px-4 py-12 md:py-20">
        <header className="mb-12 text-center space-y-4">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4 border border-blue-100 dark:border-blue-800">
             ✨ AI-Powered Transliteration
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400 tracking-tight mb-6 pb-4">
            Singlish to Sinhala
          </h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto dark:text-gray-400">
            Instantly convert Romanized Sinhala into natural, grammatically correct Sinhala script using advanced AI.
          </p>
        </header>

        <ConverterUi />

        <footer className="mt-20 border-t border-gray-200 dark:border-gray-800 pt-8 text-center text-sm text-gray-400">
          <p>© {new Date().getFullYear()} Singlish AI. Powered by Google Gemini.</p>
          <p className="mt-2 text-xs">
            Your text is processed securely and not stored on our servers. 
            <br className="hidden sm:block" />
            Recent history is saved locally in your browser.
          </p>
        </footer>
      </div>
    </main>
  );
}
