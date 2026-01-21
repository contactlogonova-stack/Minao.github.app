import React from 'react';

interface PreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageUrl: string;
}

const PreviewModal: React.FC<PreviewModalProps> = ({ isOpen, onClose, imageUrl }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4" onClick={onClose}>
      <div className="bg-[#0f0f0f] w-full max-w-4xl rounded-xl border border-gray-800 shadow-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
        {/* Mock YouTube Header */}
        <div className="h-14 border-b border-gray-800 flex items-center px-4 justify-between">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-gray-700"></div>
            <div className="h-4 w-32 bg-gray-700 rounded"></div>
          </div>
          <button onClick={onClose} className="text-white hover:text-red-500">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="p-8 bg-[#0f0f0f]">
            <h3 className="text-gray-400 mb-6 font-display uppercase tracking-widest text-sm text-center">Simulation de Flux YouTube</h3>
            
            <div className="max-w-2xl mx-auto cursor-pointer group">
                {/* Thumbnail Container */}
                <div className="relative aspect-video rounded-xl overflow-hidden shadow-lg border border-gray-800 group-hover:border-white/20 transition-all">
                    <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" />
                    <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs font-bold px-1.5 py-0.5 rounded">12:42</div>
                </div>

                {/* Metadata */}
                <div className="flex gap-3 mt-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-banana to-orange-500 flex-shrink-0"></div>
                    <div className="flex-1">
                        <div className="h-5 w-11/12 bg-white rounded-sm mb-2 group-hover:text-banana transition-colors">
                           <span className="text-white font-bold text-lg line-clamp-2 leading-tight">Ceci est un titre accrocheur généré pour tester votre CTR ! 😱</span>
                        </div>
                        <div className="text-[#AAAAAA] text-sm">Nom de la Chaîne</div>
                        <div className="text-[#AAAAAA] text-sm mt-0.5">458 k vues • il y a 2 heures</div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default PreviewModal;