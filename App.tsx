import React, { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { GameEngine } from './components/GameEngine';
import { AppView, Language } from './types';

function App() {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [lang, setLang] = useState<Language>(Language.EN);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 antialiased selection:bg-neon-pink selection:text-white">
      {currentView === AppView.DASHBOARD ? (
        <Dashboard 
          lang={lang} 
          setLang={setLang}
          onStart={() => setCurrentView(AppView.GAME)} 
        />
      ) : (
        <GameEngine 
          lang={lang} 
          onExit={() => setCurrentView(AppView.DASHBOARD)} 
        />
      )}
    </div>
  );
}

export default App;
