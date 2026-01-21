import React, { useState, useEffect } from 'react';
import { TokenPack, GeneratedImage, AspectRatio, GenerationParams, ImageSize } from './types';
import { TOKEN_PACKS, TEMPLATES, ASSETS, ASPECT_RATIOS, IMAGE_SIZES } from './constants';
import { getBalance, deductToken } from './services/walletService';
import { generateThumbnail } from './services/geminiService';
import PricingModal from './components/PricingModal';
import PreviewModal from './components/PreviewModal';

const App: React.FC = () => {
  // State
  const [balance, setBalance] = useState<number>(0);
  const [isPricingOpen, setIsPricingOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  
  // Generation State
  const [isGenerating, setIsGenerating] = useState(false);
  const [params, setParams] = useState<GenerationParams>({
    prompt: '',
    aspectRatio: AspectRatio.YouTube,
    imageSize: ImageSize.Size1K,
    template: 'none',
    textOverlay: '',
    contrastLevel: 'normal',
    assets: []
  });
  
  // History
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  const [selectedImage, setSelectedImage] = useState<GeneratedImage | null>(null);

  // Initialize
  useEffect(() => {
    setBalance(getBalance());
  }, []);

  const handleGenerate = async () => {
    if (balance <= 0) {
      setIsPricingOpen(true);
      return;
    }
    
    if (!params.prompt) return;

    setIsGenerating(true);
    try {
      const imageUrl = await generateThumbnail(params);
      
      const newImage: GeneratedImage = {
        id: Date.now().toString(),
        url: imageUrl,
        prompt: params.prompt,
        aspectRatio: params.aspectRatio,
        timestamp: Date.now()
      };

      setGeneratedImages(prev => [newImage, ...prev]);
      setSelectedImage(newImage);
      
      if (deductToken()) {
        setBalance(getBalance());
      }
    } catch (e) {
      alert("Erreur lors de la génération: " + (e instanceof Error ? e.message : "Inconnue"));
    } finally {
      setIsGenerating(false);
    }
  };

  const toggleAsset = (assetId: string) => {
    setParams(prev => {
      const current = prev.assets || [];
      if (current.includes(assetId)) {
        return { ...prev, assets: current.filter(a => a !== assetId) };
      } else {
        return { ...prev, assets: [...current, assetId] };
      }
    });
  };

  const handleDownload = () => {
    if (!selectedImage) return;
    const link = document.createElement('a');
    link.href = selectedImage.url;
    link.download = `nano-banana-${selectedImage.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-200">
      {/* Header */}
      <header className="h-16 border-b border-gray-800 bg-nano-card/50 backdrop-blur sticky top-0 z-30 flex items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-banana rounded flex items-center justify-center text-black font-bold text-xl">N</div>
          <span className="font-display text-xl font-bold tracking-tight text-white">NANO <span className="text-banana">BANANA</span></span>
        </div>

        <div className="flex items-center gap-4">
          <div 
            onClick={() => setIsPricingOpen(true)}
            className="flex items-center gap-2 bg-gray-800 px-3 py-1.5 rounded-full cursor-pointer hover:bg-gray-700 border border-gray-700 transition-colors"
          >
            <div className="w-2 h-2 rounded-full bg-banana animate-pulse"></div>
            <span className="font-mono font-bold text-banana">{balance} Tokens</span>
            <span className="text-gray-500 text-xs ml-1">+</span>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 flex overflow-hidden">
        
        {/* Left Sidebar: Controls */}
        <aside className="w-80 bg-nano-card border-r border-gray-800 flex flex-col overflow-y-auto p-5 gap-6 custom-scrollbar z-20">
          
          {/* Prompt Section */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Sujet de la vidéo</label>
            <textarea 
              value={params.prompt}
              onChange={e => setParams({...params, prompt: e.target.value})}
              placeholder="Ex: Choqué par le prix de l'iPhone 16..."
              className="w-full bg-[#0F172A] border border-gray-700 rounded-lg p-3 text-sm focus:border-banana focus:outline-none min-h-[80px] resize-none"
            />
          </div>

          {/* Aspect Ratio */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Format</label>
            <div className="grid grid-cols-3 gap-2">
              {ASPECT_RATIOS.map(ratio => (
                <button
                  key={ratio.value}
                  onClick={() => setParams({...params, aspectRatio: ratio.value as AspectRatio})}
                  className={`flex flex-col items-center justify-center p-2 rounded-lg border text-xs transition-all ${
                    params.aspectRatio === ratio.value 
                      ? 'border-banana bg-banana/10 text-white' 
                      : 'border-gray-700 text-gray-400 hover:bg-gray-800'
                  }`}
                >
                   <span className="mb-1 text-lg">
                     {ratio.icon === 'video' && '📺'}
                     {ratio.icon === 'smartphone' && '📱'}
                     {ratio.icon === 'instagram' && '🟦'}
                   </span>
                   {ratio.label.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Image Size */}
           <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Résolution</label>
            <div className="grid grid-cols-3 gap-2">
              {IMAGE_SIZES.map(size => (
                <button
                  key={size.value}
                  onClick={() => setParams({...params, imageSize: size.value as ImageSize})}
                  className={`flex flex-col items-center justify-center p-2 rounded-lg border text-xs transition-all ${
                    params.imageSize === size.value 
                      ? 'border-nano-accent bg-nano-accent/10 text-white' 
                      : 'border-gray-700 text-gray-400 hover:bg-gray-800'
                  }`}
                >
                   {size.label.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Templates */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Template (Niche)</label>
            <select 
              value={params.template}
              onChange={e => setParams({...params, template: e.target.value})}
              className="w-full bg-[#0F172A] border border-gray-700 rounded-lg p-2 text-sm focus:border-banana focus:outline-none"
            >
              {TEMPLATES.map(t => (
                <option key={t.id} value={t.id}>{t.label}</option>
              ))}
            </select>
          </div>

          {/* Text Overlay */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Texte "High Contrast"</label>
            <input 
              type="text"
              value={params.textOverlay}
              onChange={e => setParams({...params, textOverlay: e.target.value})}
              placeholder="Texte court (3-4 mots max)"
              className="w-full bg-[#0F172A] border border-gray-700 rounded-lg p-2 text-sm focus:border-banana focus:outline-none font-display uppercase tracking-wider"
            />
          </div>

           {/* Assets */}
           <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Assets Dynamiques</label>
            <div className="flex flex-wrap gap-2">
              {ASSETS.map(asset => (
                <button
                  key={asset.id}
                  onClick={() => toggleAsset(asset.id)}
                  className={`px-2 py-1 rounded text-xs border transition-all ${
                    params.assets?.includes(asset.id)
                      ? 'border-banana text-banana bg-banana/10'
                      : 'border-gray-700 text-gray-500 hover:border-gray-500'
                  }`}
                >
                  {asset.label}
                </button>
              ))}
            </div>
          </div>

          <button 
            onClick={handleGenerate}
            disabled={isGenerating}
            className={`mt-auto w-full py-4 rounded-xl font-display font-bold text-xl uppercase tracking-wider transition-all shadow-lg shadow-banana/10 ${
              isGenerating 
                ? 'bg-gray-700 text-gray-400 cursor-not-allowed' 
                : 'bg-banana text-black hover:bg-white hover:scale-[1.02]'
            }`}
          >
            {isGenerating ? 'IA en cours...' : 'Générer (1 Token)'}
          </button>

        </aside>

        {/* Center: Canvas / Viewport */}
        <section className="flex-1 bg-[#050912] relative flex flex-col">
          {selectedImage ? (
            <div className="flex-1 flex items-center justify-center p-10">
              <div className={`relative shadow-2xl transition-all duration-500 ${
                selectedImage.aspectRatio === AspectRatio.Shorts ? 'h-full aspect-[9/16]' : 
                selectedImage.aspectRatio === AspectRatio.Square ? 'h-[80%] aspect-square' :
                'w-full max-w-4xl aspect-video'
              }`}>
                <img 
                  src={selectedImage.url} 
                  alt={selectedImage.prompt} 
                  className="w-full h-full object-contain bg-[#0f0f0f] rounded-lg border border-gray-800"
                />
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-gray-600">
               <div className="w-20 h-20 border-4 border-gray-800 rounded-full flex items-center justify-center mb-4">
                 <span className="text-4xl">🍌</span>
               </div>
               <p>Commencez par configurer votre miniature à gauche.</p>
            </div>
          )}

          {/* Toolbar Actions */}
          {selectedImage && (
             <div className="h-16 border-t border-gray-800 bg-nano-card px-6 flex items-center justify-end gap-3">
                <button onClick={() => setIsPreviewOpen(true)} className="px-4 py-2 text-sm bg-gray-700 hover:bg-gray-600 rounded-lg text-white font-medium flex items-center gap-2">
                   <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                   Preview Context
                </button>
                <button onClick={handleDownload} className="px-4 py-2 text-sm bg-nano-accent hover:bg-sky-400 rounded-lg text-black font-bold flex items-center gap-2">
                   <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                   Export HD
                </button>
             </div>
          )}
        </section>

        {/* Right Sidebar: History (Hidden on small screens) */}
        <aside className="w-64 bg-nano-card border-l border-gray-800 hidden xl:flex flex-col p-4 overflow-y-auto">
           <h3 className="text-xs font-bold text-gray-500 uppercase mb-4">Récents</h3>
           <div className="flex flex-col gap-3">
             {generatedImages.map(img => (
               <div 
                key={img.id} 
                onClick={() => setSelectedImage(img)}
                className={`cursor-pointer group rounded-lg overflow-hidden border transition-all ${selectedImage?.id === img.id ? 'border-banana' : 'border-gray-700 hover:border-gray-500'}`}
               >
                 <img src={img.url} alt="History" className="w-full aspect-video object-cover" />
                 <div className="p-2 bg-gray-800">
                    <p className="text-[10px] text-gray-400 truncate">{img.prompt}</p>
                 </div>
               </div>
             ))}
             {generatedImages.length === 0 && (
                <p className="text-gray-600 text-sm text-center italic mt-10">L'historique apparaîtra ici.</p>
             )}
           </div>
        </aside>

      </main>

      <PricingModal 
        isOpen={isPricingOpen} 
        onClose={() => setIsPricingOpen(false)} 
        onSuccess={() => setBalance(getBalance())}
      />

      {selectedImage && (
        <PreviewModal 
          isOpen={isPreviewOpen} 
          onClose={() => setIsPreviewOpen(false)} 
          imageUrl={selectedImage.url}
        />
      )}

    </div>
  );
};

export default App;