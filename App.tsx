import React, { useState, useRef } from 'react';
import { QuoteCard } from './components/QuoteCard';
import { Editor } from './components/Editor';
import { QuoteState, CardConfig } from './types';

const App: React.FC = () => {
  const [data, setData] = useState<QuoteState>({
    prompt: "",
    fullResponse: "Creativity is just connecting things. When you ask creative people how they did something, they feel a little guilty because they didn't really do it, they just saw something.",
    selectedText: "Creativity is just connecting things.",
    timestamp: new Date(),
  });

  const [config, setConfig] = useState<CardConfig>({
    theme: 'light',
    aspectRatio: 'portrait',
    showPrompt: true,
    blurStrength: 'medium',
  });

  const cardRef = useRef<HTMLDivElement>(null);
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const handleDownload = async () => {
    if (!cardRef.current || !(window as any).html2canvas) {
      alert("Image generation library not ready. Please refresh or check connection.");
      return;
    }

    try {
      // Temporarily scale up for better resolution
      const originalTransform = cardRef.current.style.transform;
      // cardRef.current.style.transform = 'scale(2)'; 

      const canvas = await (window as any).html2canvas(cardRef.current, {
        scale: 2, // Retina quality
        useCORS: true,
        backgroundColor: null,
        logging: false,
      });

      // Restore
      cardRef.current.style.transform = originalTransform;

      const link = document.createElement('a');
      link.download = `lumina-insight-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (err) {
      console.error("Export failed", err);
      alert("Failed to export image. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-[#e5e5e5] text-zinc-900 font-sans overflow-hidden flex flex-col md:flex-row">
      
      {/* Mobile Header */}
      <div className="md:hidden p-4 bg-white border-b flex justify-between items-center z-30">
        <h1 className="font-serif font-bold text-xl">Lumina</h1>
        <button 
          onClick={() => setSidebarOpen(!isSidebarOpen)}
          className="p-2 bg-zinc-100 rounded-lg text-sm font-medium"
        >
          {isSidebarOpen ? 'Close' : 'Customize'}
        </button>
      </div>

      {/* Main Preview Area */}
      <div className="flex-1 relative flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')] bg-cover bg-center">
         <div className="absolute inset-0 bg-white/50 backdrop-blur-3xl"></div>
         
         {/* The Card Container */}
         <div className="relative z-10 w-full max-w-2xl scale-90 md:scale-100 transition-transform">
            <QuoteCard 
              data={data} 
              config={config} 
              cardRef={cardRef} 
            />
         </div>
      </div>

      {/* Sidebar / Editor */}
      <div className={`fixed inset-y-0 right-0 transform ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'} md:relative md:translate-x-0 transition-transform duration-300 ease-in-out z-40 md:w-auto md:flex-shrink-0`}>
        <Editor 
          data={data}
          config={config}
          onUpdateData={(newData) => setData(prev => ({ ...prev, ...newData }))}
          onUpdateConfig={(newConfig) => setConfig(prev => ({ ...prev, ...newConfig }))}
          onDownload={handleDownload}
        />
      </div>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

    </div>
  );
};

export default App;