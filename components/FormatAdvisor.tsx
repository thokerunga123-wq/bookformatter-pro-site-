
import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Sparkles, Loader2, BookOpen } from 'lucide-react';
import SectionHeading from './SectionHeading';

const FormatAdvisor: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleCheck = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `I am an author. My book details: ${prompt}. 
        Provide professional formatting advice (trim size, margins, font style) 
        and tell me how Book Formatter Pro software specifically handles these requirements. 
        Keep it concise, supportive, and highlight that our software automates everything you recommend.`,
        config: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
        }
      });
      setResult(response.text || "Could not generate advice. Please try again.");
    } catch (error) {
      console.error(error);
      setResult("Oops! The AI is busy right now. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 px-4 bg-[#0a0a0a]">
      <div className="max-w-4xl mx-auto">
        <div className="bg-[#1a1a1a] p-8 md:p-12 rounded-3xl border border-[#FF8C00]/20 shadow-2xl">
          <SectionHeading className="!mb-6">AI Format Advisor</SectionHeading>
          <p className="text-gray-400 mb-8">
            Describe your book (e.g., "A 200-page fantasy novel for Kindle and Paperback") and let our AI provide instant formatting specs.
          </p>
          
          <div className="relative">
            <textarea 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="E.g. I have a 150-page non-fiction business book and I want it on Amazon Print..."
              className="w-full bg-black border border-gray-800 rounded-xl p-5 text-white focus:border-[#FF8C00] outline-none transition-all h-32 resize-none"
            />
            <button 
              onClick={handleCheck}
              disabled={loading || !prompt}
              className="absolute bottom-4 right-4 bg-[#FF8C00] text-black px-6 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-[#ffb347] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
              Get Expert Advice
            </button>
          </div>

          {result && (
            <div className="mt-8 p-6 bg-black/50 border border-[#FF8C00]/10 rounded-xl animate-in fade-in slide-in-from-top-4 duration-500">
              <div className="flex items-center gap-2 text-[#FF8C00] font-bold mb-3">
                <BookOpen size={18} />
                Expert Recommendation:
              </div>
              <div className="text-gray-300 whitespace-pre-wrap text-sm md:text-base leading-relaxed">
                {result}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default FormatAdvisor;
