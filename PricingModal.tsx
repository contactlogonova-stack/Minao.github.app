import React, { useState } from 'react';
import { TOKEN_PACKS } from '../constants';
import { processPayment } from '../services/walletService';

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const PricingModal: React.FC<PricingModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [processing, setProcessing] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleBuy = async (packId: string, amount: number) => {
    setProcessing(packId);
    await processPayment(packId, amount);
    setProcessing(null);
    onSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-nano-card w-full max-w-4xl rounded-2xl border border-gray-700 shadow-2xl p-6 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>

        <h2 className="text-3xl font-display font-bold text-banana mb-2 text-center">Recharger vos Tokens</h2>
        <p className="text-gray-400 text-center mb-8">Investissez dans votre croissance. Générez sans limite.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {TOKEN_PACKS.map((pack) => (
            <div 
              key={pack.id} 
              className={`relative flex flex-col p-5 rounded-xl border ${pack.bestValue ? 'border-banana bg-banana/10' : 'border-gray-700 bg-gray-800/50'} hover:border-banana hover:transform hover:scale-105 transition-all duration-300`}
            >
              {pack.bestValue && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-banana text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Populaire
                </span>
              )}
              
              <div className="mb-4 text-center">
                <h3 className="text-xl font-bold text-white">{pack.name}</h3>
                <div className="text-3xl font-display font-bold text-banana mt-2">{pack.price}€</div>
                <div className="text-sm text-gray-400">{pack.tokens} Tokens</div>
                <div className="text-xs text-gray-500 mt-1">{(pack.price / pack.tokens).toFixed(3)}€ / img</div>
              </div>

              {pack.bonus && (
                <div className="bg-green-500/20 text-green-400 text-xs text-center py-1 rounded mb-4 font-bold border border-green-500/30">
                  {pack.bonus}
                </div>
              )}

              <button
                disabled={!!processing}
                onClick={() => handleBuy(pack.id, pack.tokens)}
                className={`mt-auto w-full py-2 rounded-lg font-bold text-sm transition-colors ${
                  processing === pack.id 
                    ? 'bg-gray-600 cursor-wait' 
                    : 'bg-white text-black hover:bg-banana'
                }`}
              >
                {processing === pack.id ? 'Paiement...' : 'Acheter'}
              </button>
            </div>
          ))}
        </div>
        
        <div className="mt-8 text-center text-xs text-gray-500 flex justify-center items-center gap-2">
          <span className="flex items-center gap-1"><span className="w-2 h-2 bg-green-500 rounded-full"></span> Paiement sécurisé par Money Fusion</span>
        </div>
      </div>
    </div>
  );
};

export default PricingModal;