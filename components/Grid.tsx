import React from 'react';
import { Tile, GameState } from '../types';

interface GridProps {
  tiles: Tile[];
  gridSize: number;
  gameState: GameState;
  onTileClick: (id: number) => void;
}

export const Grid: React.FC<GridProps> = ({ tiles, gridSize, gameState, onTileClick }) => {
  // Calculate dynamic grid columns class
  // Note: Tailwind requires full class names for tree-shaking usually, but we can map them or use style.
  // Using style for grid-template-columns ensures perfect responsiveness for any N.
  
  const gridStyle = {
    gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`,
  };

  return (
    <div 
      className="grid gap-2 w-full max-w-[400px] aspect-square p-4 bg-slate-800/50 rounded-xl border border-slate-700 shadow-2xl relative"
      style={gridStyle}
    >
      {tiles.map((tile) => {
        let buttonClass = "w-full h-full rounded-md transition-all duration-300 transform border ";
        
        // Base state
        if (gameState === GameState.PREVIEW && tile.isActive) {
           // Preview Phase: Active tiles glow cyan
           buttonClass += "bg-neon-cyan border-neon-cyan shadow-[0_0_15px_rgba(6,182,212,0.6)] scale-95";
        } else if (tile.isSelected && tile.isActive) {
           // Correctly selected: Glow green/cyan and stick
           buttonClass += "bg-emerald-500 border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.6)] scale-95";
        } else if (tile.isMistake) {
           // Wrongly selected: Red
           buttonClass += "bg-red-500 border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.6)] animate-pulse";
        } else {
           // Idle state
           buttonClass += "bg-slate-700/50 border-slate-600 hover:bg-slate-600/80 hover:border-slate-500";
        }

        // Interaction rules
        const isClickable = gameState === GameState.INPUT && !tile.isSelected && !tile.isMistake;
        if (isClickable) {
            buttonClass += " cursor-pointer active:scale-90";
        } else {
            buttonClass += " cursor-default";
        }

        return (
          <button
            key={tile.id}
            onClick={() => isClickable && onTileClick(tile.id)}
            className={buttonClass}
            disabled={!isClickable}
            aria-label={`Tile ${tile.id}`}
          />
        );
      })}
    </div>
  );
};
