import React, { useState, useRef, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { ResultDisplay } from './components/ResultDisplay';
import { processQuery } from './services/coordinatorService';
import { SimulationResult } from './types';
import { Send, Sparkles, Loader2 } from 'lucide-react';

const App: React.FC = () => {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<SimulationResult | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setResult(null);

    try {
      const data = await processQuery(query);
      setResult(data);
      // Wait for render then scroll
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (error) {
      console.error("Error processing query", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Header />

      <div className="flex-1 flex flex-col md:flex-row max-w-7xl w-full mx-auto md:p-6 gap-6">
        
        <Sidebar activeAgent={result?.agent} />

        <main className="flex-1 flex flex-col gap-6 p-4 md:p-0">
          {/* Input Section */}
          <section className="bg-white rounded-2xl shadow-sm border border-gray-200 p-1">
            <div className="relative">
              <div className="absolute top-3 left-4 flex items-center gap-2 pointer-events-none">
                <Sparkles className="w-4 h-4 text-medical-500" />
                <span className="text-xs font-semibold text-medical-600 uppercase tracking-wide">
                  Koordinator Sistem
                </span>
              </div>
              <textarea
                ref={textareaRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Contoh: 'Saya ingin tahu tentang kondisi medis Trombosis Vena Dalam (DVT).'"
                className="w-full min-h-[140px] pt-10 pb-16 px-4 bg-transparent border-none focus:ring-0 text-gray-800 placeholder-gray-400 resize-none text-base md:text-lg leading-relaxed"
                disabled={isLoading}
              />
              
              <div className="absolute bottom-3 right-3 left-3 flex justify-between items-center border-t border-gray-100 pt-3">
                <p className="text-xs text-gray-400 hidden sm:block">
                  Tekan <strong>Enter</strong> untuk mengirim
                </p>
                <button
                  onClick={() => handleSubmit()}
                  disabled={!query.trim() || isLoading}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-medium transition-all duration-200 ${
                    !query.trim() || isLoading
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-medical-900 hover:bg-medical-800 text-white shadow-md hover:shadow-lg transform active:scale-95'
                  }`}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Memproses...</span>
                    </>
                  ) : (
                    <>
                      <span>Kirim Permintaan</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </section>

          {/* Results Section */}
          <section ref={resultsRef} className="flex-1">
            {result ? (
              <ResultDisplay result={result} />
            ) : (
              !isLoading && (
                <div className="h-full flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-gray-200 rounded-2xl text-gray-400 bg-gray-50/50">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm">
                    <Sparkles className="w-8 h-8 text-gray-300" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-600">Menunggu Permintaan</h3>
                  <p className="max-w-md mt-2 text-sm">
                    Silakan masukkan pertanyaan medis, operasional, atau administratif di atas. Koordinator akan memilih agen terbaik untuk Anda.
                  </p>
                </div>
              )
            )}
          </section>
        </main>
      </div>

      <footer className="bg-white border-t border-gray-200 py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-6 text-center text-xs text-gray-500">
          <p>Dirancang oleh Profesor Sistem Akuntansi - Memastikan Akurasi Data dan Efisiensi Operasional (HIS/SIMRS) [1, 2]</p>
          <p className="mt-1 opacity-75">&copy; {new Date().getFullYear()} SAAPS Prototype v2.0</p>
        </div>
      </footer>
    </div>
  );
};

export default App;