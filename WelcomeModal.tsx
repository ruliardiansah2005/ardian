import { useEffect, useState } from 'react';
import { CheckCircle, X, Sparkles } from 'lucide-react';

interface WelcomeModalProps {
  userName: string;
  isNewUser?: boolean;
  onClose: () => void;
}

export default function WelcomeModal({ userName, isNewUser = false, onClose }: WelcomeModalProps) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Trigger animation after mount
    setTimeout(() => setShow(true), 100);

    // Auto close after 3 seconds
    const timer = setTimeout(() => {
      handleClose();
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setShow(false);
    setTimeout(onClose, 300);
  };

  return (
    <div 
      className={`fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
        show ? 'opacity-100' : 'opacity-0'
      }`}
      onClick={handleClose}
    >
      <div 
        className={`bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative transition-all duration-500 ${
          show ? 'scale-100 translate-y-0' : 'scale-95 translate-y-4'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button - positioned higher to avoid covering text */}
        <button
          onClick={handleClose}
          className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-full transition-colors z-10"
          aria-label="Tutup"
        >
          <X className="w-4 h-4 text-gray-500" />
        </button>

        {/* Success Icon */}
        <div className="flex justify-center mb-6 mt-2">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-full blur-xl opacity-50 animate-pulse"></div>
            <div className="relative w-16 h-16 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-full flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
          </div>
        </div>

        {/* Welcome Message */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <h2 className="text-2xl font-black text-gray-900">
              {isNewUser ? 'Selamat Datang' : 'Selamat Datang Kembali'}
            </h2>
            <Sparkles className="w-5 h-5 text-yellow-500" />
          </div>
          
          <p className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-600 mb-3">
            {userName}
          </p>

          <p className="text-sm text-gray-600">
            {isNewUser 
              ? 'Akun Anda berhasil dibuat! Mari mulai menjelajahi platform MineWatch EIA.'
              : 'Anda berhasil masuk ke platform MineWatch EIA.'
            }
          </p>
        </div>

        {/* Auto Close Indicator */}
        <div className="mt-6">
          <div className="w-full h-1 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full"
              style={{ 
                animation: 'progress 3s linear',
                transformOrigin: 'left'
              }}
            ></div>
          </div>
        </div>

        <style>{`
          @keyframes progress {
            from {
              transform: scaleX(0);
            }
            to {
              transform: scaleX(1);
            }
          }
        `}</style>
      </div>
    </div>
  );
}