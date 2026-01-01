
import React, { useState } from 'react';
import { useAppContext } from '../App';
import { geminiService } from '../services/geminiService';
import { MARKETPLACE_CONFIG } from '../constants';
import { LoadingSpinner } from './Common';
// Added mockBackend import from utils to fix the reference error on line 38
import { mockBackend } from '../utils';

const MintModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const { currentUser, addMarketItem } = useAppContext();
  const [idea, setIdea] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState<'prompt' | 'preview'>('prompt');
  const [previewData, setPreviewData] = useState<any>(null);

  if (!isOpen) return null;

  const handleMaterialize = async () => {
    if (!idea.trim()) return;
    setIsProcessing(true);
    try {
      const metadata = await geminiService.generateDreamMetadata(idea);
      const imageUrl = await geminiService.generateDreamImage(metadata.prompt);
      setPreviewData({ ...metadata, imageUrl });
      setStep('preview');
    } catch (e) {
      console.error(e);
      alert("Neural Rail Error: Generation Interrupted");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleMint = async () => {
    if (!currentUser) return;
    setIsProcessing(true);
    try {
      // Actually mint in our mock backend
      const nft = await mockBackend.mintDreamNFT({
        prompt: previewData.prompt,
        style: previewData.style,
        tags: previewData.tags,
        privacy: 'public',
        licensing: 'personal',
        emotionTone: previewData.emotionTone,
        complexityScore: 80
      }, currentUser.walletAddress);

      // Override mock img with our real AI img
      nft.visualizationUrl = previewData.imageUrl;
      nft.description = previewData.description;

      addMarketItem(nft);
      onClose();
      setStep('prompt');
      setIdea('');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-md" onClick={onClose}></div>
      <div className="bg-[#161b2b] w-full max-w-2xl rounded-3xl border border-slate-800 z-10 p-8 shadow-2xl relative overflow-hidden">
        
        {isProcessing && (
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center text-center p-12">
             <div className="relative mb-8">
               <div className="w-24 h-24 border-4 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin"></div>
               <div className="absolute inset-0 flex items-center justify-center">
                 <i className="fa-solid fa-brain text-2xl text-cyan-400 animate-pulse"></i>
               </div>
             </div>
             <h3 className="text-2xl font-black mb-2">Consulting Neural Core...</h3>
             <p className="text-slate-400">Materializing subconscious patterns into programmable value. Please maintain cortical connection.</p>
          </div>
        )}

        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-black">Materialize New Asset</h2>
            <p className="text-slate-400 text-sm">Powered by Multi-Million Dollar Agentic AI Core</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-full transition-colors">
            <i className="fa-solid fa-xmark text-xl text-slate-500"></i>
          </button>
        </header>

        {step === 'prompt' ? (
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase text-slate-500 tracking-widest">Initial Idea Context</label>
              <textarea 
                className="w-full h-40 bg-[#0b0f1a] border border-slate-800 rounded-2xl p-4 focus:ring-2 focus:ring-cyan-500/50 outline-none transition-all resize-none text-lg"
                placeholder="Describe a vague dream fragment... (e.g. 'A city made of glass floating in a nebula')"
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
              />
            </div>

            <div className="bg-cyan-500/5 p-4 rounded-2xl border border-cyan-500/20">
               <div className="flex items-start gap-4 text-cyan-400">
                 <i className="fa-solid fa-circle-info mt-1"></i>
                 <p className="text-sm">
                   Our Agentic AI will expand your fragment into a high-fidelity visualization prompt, 
                   calculate rarity parameters, and generate an immutable cryptographic pattern.
                 </p>
               </div>
            </div>

            <button 
              onClick={handleMaterialize}
              disabled={!idea.trim() || isProcessing}
              className="w-full py-5 bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-2xl font-black text-xl transition-all shadow-xl shadow-cyan-500/20 flex items-center justify-center gap-3"
            >
              <i className="fa-solid fa-atom animate-spin-slow"></i>
              START MATERIALIZATION
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="w-full md:w-1/2 aspect-square rounded-2xl overflow-hidden shadow-2xl border border-slate-800">
                <img src={previewData.imageUrl} className="w-full h-full object-cover" alt="generation" />
              </div>
              <div className="w-full md:w-1/2 space-y-4">
                <div>
                   <span className="px-3 py-1 bg-purple-500/10 text-purple-400 rounded-lg text-[10px] font-black border border-purple-500/20">
                     PROPOSED STYLE: {previewData.style}
                   </span>
                   <h3 className="text-xl font-black mt-2 leading-tight">{previewData.prompt}</h3>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed italic">
                  {previewData.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {previewData.tags.map((t: string) => (
                    <span key={t} className="text-[10px] text-cyan-400 font-bold">#{t}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => setStep('prompt')}
                className="flex-1 py-4 bg-slate-800 hover:bg-slate-700 rounded-2xl font-black text-lg transition-all"
              >
                DISCARD & RETRY
              </button>
              <button 
                onClick={handleMint}
                className="flex-[2] py-4 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 rounded-2xl font-black text-xl transition-all shadow-xl shadow-green-500/20"
              >
                MINT ASSET ({MARKETPLACE_CONFIG.MINT_FEE_ETH} ETH)
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default MintModal;
