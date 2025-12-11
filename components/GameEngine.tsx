import React, { useState, useEffect, useCallback, useRef } from 'react';
import { AppView, GameState, Language, Tile, LevelConfig } from '../types';
import { TEXT, INITIAL_LIVES, BASE_SCORE } from '../constants';
import { Grid } from './Grid';
import { Heart, RefreshCw, LogOut, Trophy, Zap } from 'lucide-react';

interface GameEngineProps {
  lang: Language;
  onExit: () => void;
}

// Logic to determine difficulty based on level
const getLevelConfig = (level: number): LevelConfig => {
  // Grid grows every 3 levels
  const gridSize = Math.min(6, 3 + Math.floor((level - 1) / 3)); 
  // Active tiles increase with level, capped by grid area - buffer
  const totalTiles = gridSize * gridSize;
  const baseActive = 3 + (level - 1);
  const activeCount = Math.min(baseActive, Math.floor(totalTiles * 0.6));
  // Time decreases slightly as levels go up, but grid size bumps reset it slightly
  const baseTime = 2000; // 2 seconds base
  const timePenalty = (level * 100);
  const sizeBonus = (gridSize - 3) * 1000;
  const previewDuration = Math.max(800, baseTime - timePenalty + sizeBonus);

  return { gridSize, activeCount, previewDuration };
};

export const GameEngine: React.FC<GameEngineProps> = ({ lang, onExit }) => {
  const t = TEXT[lang];
  const [level, setLevel] = useState(1);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(INITIAL_LIVES);
  const [gameState, setGameState] = useState<GameState>(GameState.IDLE);
  const [tiles, setTiles] = useState<Tile[]>([]);
  const [config, setConfig] = useState<LevelConfig>(getLevelConfig(1));
  const [message, setMessage] = useState('');
  
  // Sounds/Audio context could be added here, keeping it visual for now.

  const timerRef = useRef<number | null>(null);

  // Initialize level
  const startLevel = useCallback(() => {
    const newConfig = getLevelConfig(level);
    setConfig(newConfig);
    
    // Generate Tiles
    const totalTiles = newConfig.gridSize * newConfig.gridSize;
    const newTiles: Tile[] = Array.from({ length: totalTiles }, (_, i) => ({
      id: i,
      isActive: false,
      isSelected: false,
      isMistake: false,
    }));

    // Randomly select active tiles
    const indices = Array.from({ length: totalTiles }, (_, i) => i);
    const shuffled = indices.sort(() => 0.5 - Math.random());
    const selectedIndices = shuffled.slice(0, newConfig.activeCount);
    
    selectedIndices.forEach(idx => {
      newTiles[idx].isActive = true;
    });

    setTiles(newTiles);
    setGameState(GameState.PREVIEW);
    setMessage(t.memorize);

    // Timer to hide pattern
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setGameState(GameState.INPUT);
      setMessage(t.repeat);
    }, newConfig.previewDuration);

  }, [level, t]);

  // Initial Start
  useEffect(() => {
    startLevel();
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [startLevel]);

  const handleTileClick = (id: number) => {
    if (gameState !== GameState.INPUT) return;

    setTiles(prev => {
      const newTiles = [...prev];
      const clickedTile = newTiles[id];

      if (clickedTile.isActive) {
        // Correct Click
        clickedTile.isSelected = true;
        
        // Check if level complete
        const remainingActive = newTiles.filter(t => t.isActive && !t.isSelected).length;
        if (remainingActive === 0) {
          // Win Level
          handleLevelComplete();
        }
      } else {
        // Wrong Click
        clickedTile.isMistake = true;
        handleMistake();
      }
      return newTiles;
    });
  };

  const handleLevelComplete = () => {
    setGameState(GameState.SUCCESS);
    setMessage(t.perfect);
    setScore(s => s + (BASE_SCORE * level));
    
    // Delay before next level
    setTimeout(() => {
      setLevel(l => l + 1);
    }, 1500);
  };

  const handleMistake = () => {
    // If mistake, lose a life
    setLives(prev => {
      const newLives = prev - 1;
      if (newLives <= 0) {
        setGameState(GameState.GAME_OVER);
        setMessage(t.gameOver);
      } else {
        setMessage(`${t.wrong} (-1 ${t.lives})`);
      }
      return newLives;
    });
  };

  const handleRestart = () => {
    setLevel(1);
    setScore(0);
    setLives(INITIAL_LIVES);
    // startLevel will trigger via useEffect when level sets to 1 (if it wasn't already)
    // If it was 1, we force a reload.
    if (level === 1) startLevel(); 
  };

  // Render Game Over Screen
  if (gameState === GameState.GAME_OVER) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen w-full bg-slate-900 text-center p-6 space-y-8 animate-fade-in relative z-20">
         <div className="absolute inset-0 bg-red-900/10 z-0"></div>
         <div className="z-10 bg-slate-800 p-8 rounded-2xl border-2 border-red-500 shadow-[0_0_50px_rgba(239,68,68,0.3)] max-w-sm w-full">
            <h2 className="text-4xl font-display font-black text-red-500 mb-2">{t.gameOver}</h2>
            <p className="text-slate-400 font-mono mb-6">ERROR CODE: 0xDEAD</p>
            
            <div className="bg-slate-900 p-4 rounded-lg mb-8 border border-slate-700">
              <p className="text-sm text-slate-500 mb-1">{t.finalScore}</p>
              <p className="text-4xl font-mono text-neon-cyan font-bold">{score}</p>
            </div>

            <div className="flex flex-col gap-3">
              <button 
                onClick={handleRestart}
                className="w-full py-3 bg-neon-cyan text-slate-900 font-bold rounded hover:bg-cyan-400 transition-colors flex items-center justify-center gap-2"
              >
                <RefreshCw size={20} /> {t.restart}
              </button>
              <button 
                onClick={onExit}
                className="w-full py-3 border border-slate-600 text-slate-400 font-bold rounded hover:bg-slate-700 transition-colors flex items-center justify-center gap-2"
              >
                <LogOut size={20} /> {t.backHome}
              </button>
            </div>
         </div>
      </div>
    );
  }

  // Calculate grid progress bar
  const activeCount = tiles.filter(t => t.isActive).length;
  const selectedCount = tiles.filter(t => t.isActive && t.isSelected).length;
  const progressPercent = activeCount > 0 ? (selectedCount / activeCount) * 100 : 0;

  return (
    <div className="flex flex-col items-center min-h-screen w-full bg-slate-900 p-4 relative">
       {/* Top HUD */}
       <header className="w-full max-w-2xl flex justify-between items-end mb-6 border-b border-slate-700 pb-4">
          <div>
            <div className="text-xs text-slate-500 font-mono mb-1">{t.score}</div>
            <div className="text-3xl font-mono font-bold text-neon-purple flex items-center gap-2">
              <Trophy size={24} />
              {score}
            </div>
          </div>
          
          <div className="flex flex-col items-center">
             <div className="text-xl font-display font-bold text-slate-200 tracking-widest">{t.level} {level}</div>
             <div className="text-xs text-slate-500 font-mono">{config.gridSize}x{config.gridSize} MATRIX</div>
          </div>

          <div className="flex flex-col items-end">
            <div className="text-xs text-slate-500 font-mono mb-1">{t.lives}</div>
            <div className="flex gap-1">
              {[...Array(INITIAL_LIVES)].map((_, i) => (
                <Heart 
                  key={i} 
                  size={24} 
                  className={`${i < lives ? 'fill-red-500 text-red-500' : 'text-slate-700'} transition-all`} 
                />
              ))}
            </div>
          </div>
       </header>

       {/* Status Message */}
       <div className={`mb-6 h-8 flex items-center gap-2 font-mono font-bold ${
          gameState === GameState.INPUT ? 'text-neon-cyan' :
          gameState === GameState.SUCCESS ? 'text-emerald-400' : 
          gameState === GameState.PREVIEW ? 'text-yellow-400 animate-pulse' : 'text-slate-400'
       }`}>
         <Zap size={18} />
         {message}
       </div>

       {/* Game Grid */}
       <main className="flex-1 flex flex-col items-center justify-center w-full">
         <Grid 
            tiles={tiles} 
            gridSize={config.gridSize} 
            gameState={gameState} 
            onTileClick={handleTileClick} 
         />
       </main>

       {/* Bottom Progress Bar */}
       <div className="w-full max-w-md mt-8">
          <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-neon-cyan to-neon-purple transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
       </div>

       <button 
          onClick={onExit}
          className="mt-8 text-slate-500 hover:text-slate-300 text-sm flex items-center gap-2 transition-colors"
       >
         <LogOut size={14} /> {t.backHome}
       </button>
    </div>
  );
};