import React, { useState } from 'react';
import { QuoteState, CardConfig } from '../types';
import { generateGeminiResponse } from '../services/geminiService';
import { Loader2, Sparkles, Download, Type, Layout, Eye, Moon, Sun, FileText } from 'lucide-react';

interface EditorProps {
  data: QuoteState;
  config: CardConfig;
  onUpdateData: (newData: Partial<QuoteState>) => void;
  onUpdateConfig: (newConfig: Partial<CardConfig>) => void;
  onDownload: () => void;
}

export const Editor: React.FC<EditorProps> = ({ data, config, onUpdateData, onUpdateConfig, onDownload }) => {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!data.prompt) return;
    setIsGenerating(true);
    try {
      const response = await generateGeminiResponse(data.prompt);
      onUpdateData({ fullResponse: response, selectedText: "" }); // Reset selection on new gen
    } catch (e) {
      alert("Failed to generate content. Check your API Key.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleTextSelection = (e: React.SyntheticEvent<HTMLTextAreaElement>) => {
    const target = e.target as HTMLTextAreaElement;
    const start = target.selectionStart;
    const end = target.selectionEnd;
    
    if (start !== end) {
      const selected = target.value.substring(start, end);
      onUpdateData({ selectedText: selected });
    }
  };

  return (
    <div className="h-full flex flex-col gap-6 p-6 bg-white/80 backdrop-blur-xl border-l border-zinc-200 overflow-y-auto w-full md:w-[450px] shadow-xl z-20">
      
      {/* Header */}
      <div>
        <h2 className="text-2xl font-serif font-semibold text-zinc-900">Design Insight</h2>
        <p className="text-sm text-zinc-500 mt-1">Curate your Gemini conversation.</p>
      </div>

      {/* Input Section */}
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Prompt</label>
          <div className="relative">
            <textarea
              className="w-full p-3 text-sm bg-zinc-50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:outline-none focus:border-blue-500 transition-all resize-none h-20"
              placeholder="What did you ask?"
              value={data.prompt}
              onChange={(e) => onUpdateData({ prompt: e.target.value })}
            />
            <button
              onClick={handleGenerate}
              disabled={isGenerating || !data.prompt}
              className="absolute bottom-2 right-2 p-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors shadow-sm"
              title="Generate with Gemini"
            >
              {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400 flex justify-between">
            <span>Response</span>
            <span className="text-blue-600 normal-case font-medium">Highlight text to focus</span>
          </label>
          <textarea
            className="w-full p-3 text-sm bg-zinc-50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:outline-none focus:border-blue-500 transition-all resize-none h-48 leading-relaxed"
            placeholder="Paste Gemini's response here..."
            value={data.fullResponse}
            onChange={(e) => onUpdateData({ fullResponse: e.target.value })}
            onSelect={handleTextSelection}
          />
          {data.selectedText && (
             <div className="text-xs text-zinc-500 bg-zinc-100 p-2 rounded-lg border border-zinc-200 truncate">
               <span className="font-semibold text-zinc-700">Selected: </span> "{data.selectedText}"
             </div>
          )}
        </div>
      </div>

      <hr className="border-zinc-100" />

      {/* Appearance Controls */}
      <div className="space-y-4">
         <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Appearance</label>
         
         {/* Theme */}
         <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'light', icon: Sun, label: 'Light' },
              { id: 'dark', icon: Moon, label: 'Dark' },
              { id: 'paper', icon: FileText, label: 'Paper' }
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => onUpdateConfig({ theme: t.id as any })}
                className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${config.theme === t.id ? 'bg-zinc-900 text-white border-zinc-900 shadow-md' : 'bg-white text-zinc-600 border-zinc-200 hover:bg-zinc-50'}`}
              >
                <t.icon className="w-5 h-5 mb-1" />
                <span className="text-xs font-medium">{t.label}</span>
              </button>
            ))}
         </div>

         {/* Aspect Ratio */}
         <div className="flex bg-zinc-100 p-1 rounded-lg">
            <button
               onClick={() => onUpdateConfig({ aspectRatio: 'portrait' })}
               className={`flex-1 flex items-center justify-center py-2 text-xs font-medium rounded-md transition-all ${config.aspectRatio === 'portrait' ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-500 hover:text-zinc-700'}`}
            >
              <Layout className="w-4 h-4 mr-1.5" /> Portrait (4:5)
            </button>
            <button
               onClick={() => onUpdateConfig({ aspectRatio: 'square' })}
               className={`flex-1 flex items-center justify-center py-2 text-xs font-medium rounded-md transition-all ${config.aspectRatio === 'square' ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-500 hover:text-zinc-700'}`}
            >
              <Layout className="w-4 h-4 mr-1.5 rotate-90" /> Square (1:1)
            </button>
         </div>

         {/* Toggles */}
         <div className="space-y-2">
            <div className="flex items-center justify-between p-3 bg-white border border-zinc-200 rounded-xl">
               <div className="flex items-center gap-2 text-zinc-700">
                  <Type className="w-4 h-4" />
                  <span className="text-sm font-medium">Show Prompt</span>
               </div>
               <button 
                  onClick={() => onUpdateConfig({ showPrompt: !config.showPrompt })}
                  className={`w-11 h-6 rounded-full transition-colors relative ${config.showPrompt ? 'bg-green-500' : 'bg-zinc-200'}`}
               >
                  <div className={`w-5 h-5 bg-white rounded-full shadow-sm absolute top-0.5 transition-transform ${config.showPrompt ? 'left-[calc(100%-1.375rem)]' : 'left-0.5'}`} />
               </button>
            </div>

             <div className="flex items-center justify-between p-3 bg-white border border-zinc-200 rounded-xl">
               <div className="flex items-center gap-2 text-zinc-700">
                  <Eye className="w-4 h-4" />
                  <span className="text-sm font-medium">Focus Intensity</span>
               </div>
               <div className="flex gap-1">
                  {['low', 'medium', 'high'].map((level) => (
                    <button
                      key={level}
                      onClick={() => onUpdateConfig({ blurStrength: level as any })}
                      className={`h-6 w-8 text-[10px] uppercase font-bold rounded flex items-center justify-center transition-colors ${config.blurStrength === level ? 'bg-zinc-800 text-white' : 'bg-zinc-100 text-zinc-400 hover:bg-zinc-200'}`}
                    >
                      {level[0]}
                    </button>
                  ))}
               </div>
            </div>
         </div>
      </div>

      <div className="flex-1" />

      {/* Action */}
      <button
        onClick={onDownload}
        className="w-full py-4 bg-zinc-900 text-white rounded-xl font-medium shadow-lg shadow-zinc-900/10 hover:shadow-zinc-900/20 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 group"
      >
        <Download className="w-5 h-5 group-hover:animate-bounce" />
        Download Image
      </button>

    </div>
  );
};