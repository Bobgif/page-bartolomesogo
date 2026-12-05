import React, { useState, useEffect } from 'react';

export const CookieBanner: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('barto_cookie_consent');
    if (!consent) {
      setVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('barto_cookie_consent', 'accepted');
    setVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('barto_cookie_consent', 'declined');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:max-w-md z-50 bg-barto-dark text-white border border-white/15 rounded-xl p-5 shadow-2xl">
      <p className="text-xs font-mono uppercase tracking-wider text-barto-gold mb-1">
        Privacidad y Analítica
      </p>
      <p className="text-xs text-gray-300 leading-relaxed mb-4">
        Utilizamos cookies técnicas y de medición (Analytics y Clarity) para mejorar la experiencia de navegación y los mapas de expedición.
      </p>
      <div className="flex justify-end gap-3">
        <button
          onClick={handleDecline}
          className="px-3 py-1.5 text-xs font-mono uppercase tracking-wider text-gray-400 hover:text-white transition-colors cursor-pointer"
        >
          Rechazar
        </button>
        <button
          onClick={handleAccept}
          className="px-4 py-1.5 bg-barto-gold text-barto-dark font-bold text-xs font-mono uppercase tracking-wider rounded-sm hover:opacity-90 transition-opacity cursor-pointer"
        >
          Aceptar
        </button>
      </div>
    </div>
  );
};