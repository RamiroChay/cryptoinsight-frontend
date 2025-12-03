import React from 'react';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen relative flex flex-col">
      {/* Fondo Animado */}
      <div className="matrix-background"></div>

      {/* Navbar Simple */}
      <header className="p-6 border-b border-green-500/20 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-green-500 tracking-[0.2em] uppercase drop-shadow-md">
            Crypto<span className="text-white">Insight</span>
          </h1>
          <div className="text-xs text-green-800 bg-green-500/10 px-2 py-1 rounded border border-green-500/20">
            SYSTEM STATUS: ONLINE
          </div>
        </div>
      </header>

      {/* Contenido de la página */}
      <main className="flex-grow container mx-auto p-6 z-10">
        {children}
      </main>

      {/* Footer */}
      <footer className="p-4 text-center text-gray-600 text-xs border-t border-gray-800">
        SECURE CONNECTION ESTABLISHED /// V2.0 MATRIX UI
      </footer>
    </div>
  );
};

export default Layout;