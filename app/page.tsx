'use client';

import { useState } from 'react';

export default function Home() {
  const [showModal, setShowModal] = useState(false);

  const handleYes = () => {
    setShowModal(true);
  };

  const handleNo = () => {
    // Redirect directly to WhatsApp
    window.location.href =
      'https://wa.me/917817901273?text=Namaste%20Mata%20Jii,%20Abhi%20baat%20nahi%20hui%20hai...';
  };

  const handleWhatsAppFromModal = () => {
    window.location.href =
      'https://wa.me/917817901273?text=Namaste%20Mata%20Jii,%20Milne%20ka%20samay%20yeh%20hai...';
  };

  return (
    <main className="floating-hearts min-h-screen flex items-center justify-center px-4 py-8">
      {/* Background gradient accent - subtle decorative element */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-20 right-20 w-64 h-64 rounded-full opacity-5 blur-3xl bg-gradient-to-b from-accent to-secondary" />
        <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full opacity-5 blur-3xl bg-gradient-to-t from-primary to-accent" />
      </div>

      {/* Main Card */}
      <div className="animate-fade-in w-full max-w-md">
        <div className="bg-card border-2 border-accent rounded-3xl shadow-lg p-8 md:p-10 text-center backdrop-blur-sm"
             style={{ boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)' }}>
          {/* Heading */}
          <h1 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-8 leading-tight"
              style={{ color: '#B23A48' }}>
            Aapki baat hui Apni Mata Jii seh?
          </h1>

          {/* Button Container */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {/* YES Button */}
            <button
              onClick={handleYes}
              className="flex-1 px-8 py-4 rounded-full font-bold text-white transition-all duration-300 ease-out hover:scale-105 active:scale-95 text-lg"
              style={{
                backgroundColor: '#B23A48',
                boxShadow: '0 4px 16px rgba(178, 58, 72, 0.3)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(178, 58, 72, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 4px 16px rgba(178, 58, 72, 0.3)';
              }}>
              YES 
            </button>

            {/* NO Button */}
            <button
              onClick={handleNo}
              className="flex-1 px-8 py-4 rounded-full font-bold text-white transition-all duration-300 ease-out hover:scale-105 active:scale-95 text-lg"
              style={{
                backgroundColor: '#B23A48',
                boxShadow: '0 4px 16px rgba(178, 58, 72, 0.3)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(178, 58, 72, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 4px 16px rgba(178, 58, 72, 0.3)';
              }}>
              NO 
            </button>
          </div>
        </div>

        {/* Decorative subtitle */}
        <p className="text-center text-muted-foreground text-sm mt-6 font-light">
          A moment of honesty
        </p>
      </div>

      {/* Modal */}
      {showModal && (
        <>
          {/* Modal Backdrop */}
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 animate-fade-in"
            onClick={() => setShowModal(false)}
            style={{ animation: 'fade-in 0.3s ease-out' }}
          />

          {/* Modal Content */}
          <div
            className="fixed inset-0 flex items-center justify-center z-50 px-4 py-8"
            onClick={(e) => e.currentTarget === e.target && setShowModal(false)}>
            <div
              className="bg-card rounded-3xl border-2 border-accent p-8 md:p-10 max-w-sm w-full shadow-2xl"
              style={{
                boxShadow: '0 20px 48px rgba(0, 0, 0, 0.12)',
                animation: 'fade-in-scale 0.4s ease-out',
              }}>
              {/* Modal Heading */}
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-6 text-center"
                  style={{ color: '#B23A48' }}>
                Kitne Bje Milna Hai Aur Kab?
              </h2>

              {/* Close Button */}
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors text-2xl"
                aria-label="Close modal">
                ✕
              </button>

              {/* WhatsApp Button */}
              <button
                onClick={handleWhatsAppFromModal}
                className="w-full px-8 py-4 rounded-full font-bold text-white transition-all duration-300 ease-out hover:scale-105 active:scale-95 text-lg"
                style={{
                  backgroundColor: '#B23A48',
                  boxShadow: '0 4px 16px rgba(178, 58, 72, 0.3)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 8px 24px rgba(178, 58, 72, 0.5)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = '0 4px 16px rgba(178, 58, 72, 0.3)';
                }}>
                Message on WhatsApp 
              </button>

              {/* Decorative text */}
              <p className="text-center text-muted-foreground text-xs mt-4 font-light">
                Let's talk about a meaningful moment
              </p>
            </div>
          </div>
        </>
      )}
    </main>
  );
}
