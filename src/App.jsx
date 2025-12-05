import { useState, useEffect } from 'react';
import InstallPrompt from './components/InstallPrompt';

const WINNING_COMBINATIONS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

function calculateWinner(squares) {
  for (const [a, b, c] of WINNING_COMBINATIONS) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: [a, b, c] };
    }
  }
  return null;
}

function isBoardFull(squares) {
  return squares.every(cell => cell !== null);
}

// Minimax algorithm for unbeatable AI
function minimax(board, depth, isMaximizing, alpha, beta) {
  const result = calculateWinner(board);
  
  if (result?.winner === 'O') return 10 - depth; // Bot wins
  if (result?.winner === 'X') return depth - 10; // Player wins
  if (isBoardFull(board)) return 0; // Draw
  
  if (isMaximizing) {
    let maxEval = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (!board[i]) {
        board[i] = 'O';
        const evaluation = minimax(board, depth + 1, false, alpha, beta);
        board[i] = null;
        maxEval = Math.max(maxEval, evaluation);
        alpha = Math.max(alpha, evaluation);
        if (beta <= alpha) break;
      }
    }
    return maxEval;
  } else {
    let minEval = Infinity;
    for (let i = 0; i < 9; i++) {
      if (!board[i]) {
        board[i] = 'X';
        const evaluation = minimax(board, depth + 1, true, alpha, beta);
        board[i] = null;
        minEval = Math.min(minEval, evaluation);
        beta = Math.min(beta, evaluation);
        if (beta <= alpha) break;
      }
    }
    return minEval;
  }
}

function getBotMove(board, difficulty) {
  const emptySquares = board.map((val, idx) => val === null ? idx : null).filter(v => v !== null);
  
  if (emptySquares.length === 0) return null;
  
  // Easy: 30% optimal, 70% random
  // Medium: 70% optimal, 30% random
  // Hard: 100% optimal (unbeatable)
  const optimalChance = { easy: 0.3, medium: 0.7, hard: 1 }[difficulty];
  
  if (Math.random() > optimalChance) {
    return emptySquares[Math.floor(Math.random() * emptySquares.length)];
  }
  
  let bestScore = -Infinity;
  let bestMove = emptySquares[0];
  
  for (const i of emptySquares) {
    const newBoard = [...board];
    newBoard[i] = 'O';
    const score = minimax(newBoard, 0, false, -Infinity, Infinity);
    if (score > bestScore) {
      bestScore = score;
      bestMove = i;
    }
  }
  
  return bestMove;
}

function XMark({ animate }) {
  return (
    <svg viewBox="0 0 100 100" className="w-14 h-14 md:w-20 md:h-20">
      <line
        x1="20" y1="20" x2="80" y2="80"
        stroke="#FF6B6B"
        strokeWidth="12"
        strokeLinecap="round"
        style={{
          strokeDasharray: animate ? 100 : 0,
          strokeDashoffset: animate ? 100 : 0,
          animation: animate ? 'drawX 0.3s ease forwards' : 'none'
        }}
      />
      <line
        x1="80" y1="20" x2="20" y2="80"
        stroke="#FF6B6B"
        strokeWidth="12"
        strokeLinecap="round"
        style={{
          strokeDasharray: animate ? 100 : 0,
          strokeDashoffset: animate ? 100 : 0,
          animation: animate ? 'drawX 0.3s ease 0.15s forwards' : 'none'
        }}
      />
    </svg>
  );
}

function OMark({ animate }) {
  return (
    <svg viewBox="0 0 100 100" className="w-14 h-14 md:w-20 md:h-20">
      <circle
        cx="50" cy="50" r="35"
        fill="none"
        stroke="#4ECDC4"
        strokeWidth="12"
        strokeLinecap="round"
        style={{
          strokeDasharray: animate ? 220 : 0,
          strokeDashoffset: animate ? 220 : 0,
          animation: animate ? 'drawO 0.4s ease forwards' : 'none'
        }}
      />
    </svg>
  );
}

function BotIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
      <path d="M12 2a2 2 0 012 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 017 7h1a1 1 0 011 1v3a1 1 0 01-1 1h-1v1a2 2 0 01-2 2H5a2 2 0 01-2-2v-1H2a1 1 0 01-1-1v-3a1 1 0 011-1h1a7 7 0 017-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 012-2zm-4 9a1 1 0 100 2 1 1 0 000-2zm8 0a1 1 0 100 2 1 1 0 000-2zm-4 4a4 4 0 01-4-4h8a4 4 0 01-4 4z"/>
    </svg>
  );
}

function Cell({ value, onClick, isWinning, index, lastPlayed, disabled }) {
  const isNew = lastPlayed === index;
  
  return (
    <button
      onClick={onClick}
      className={`
        relative aspect-square flex items-center justify-center
        bg-gradient-to-br from-slate-800/50 to-slate-900/80
        backdrop-blur-sm rounded-2xl
        border-2 transition-all duration-300
        ${isWinning 
          ? 'border-yellow-400 shadow-[0_0_30px_rgba(250,204,21,0.4)] scale-105' 
          : 'border-slate-700/50 hover:border-slate-500/70 hover:bg-slate-700/30'}
        ${!value && !disabled ? 'active:scale-95 cursor-pointer' : 'cursor-default'}
        ${disabled && !value ? 'opacity-70' : ''}
      `}
      disabled={!!value || disabled}
      style={{
        animation: isNew ? 'popIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)' : 'none'
      }}
    >
      {value === 'X' && <XMark animate={isNew} />}
      {value === 'O' && <OMark animate={isNew} />}
      {isWinning && (
        <div className="absolute inset-0 rounded-2xl bg-yellow-400/10 animate-pulse" />
      )}
    </button>
  );
}

function ScoreBoard({ scores, isPlayerTurn, gameOver }) {
  return (
    <div className="flex justify-center gap-4 mb-6">
      <div className={`
        flex flex-col items-center px-5 py-3 rounded-2xl
        transition-all duration-300
        ${isPlayerTurn && !gameOver
          ? 'bg-red-500/20 border-2 border-red-400 scale-105 shadow-[0_0_20px_rgba(248,113,113,0.3)]' 
          : 'bg-slate-800/50 border-2 border-slate-700/50'}
      `}>
        <span className="text-slate-400 text-xs font-semibold tracking-wider mb-1">YOU</span>
        <XMark animate={false} />
        <span className="text-2xl font-black text-white mt-1">{scores.player}</span>
      </div>
      
      <div className="flex flex-col items-center justify-center px-4">
        <span className="text-slate-500 text-xs font-medium tracking-wider">DRAWS</span>
        <span className="text-xl font-bold text-slate-400 mt-2">{scores.draws}</span>
      </div>
      
      <div className={`
        flex flex-col items-center px-5 py-3 rounded-2xl
        transition-all duration-300
        ${!isPlayerTurn && !gameOver
          ? 'bg-teal-500/20 border-2 border-teal-400 scale-105 shadow-[0_0_20px_rgba(45,212,191,0.3)]' 
          : 'bg-slate-800/50 border-2 border-slate-700/50'}
      `}>
        <div className="flex items-center gap-1 text-slate-400 text-xs font-semibold tracking-wider mb-1">
          <BotIcon />
          <span>BOT</span>
        </div>
        <OMark animate={false} />
        <span className="text-2xl font-black text-white mt-1">{scores.bot}</span>
      </div>
    </div>
  );
}

function DifficultySelector({ difficulty, onChange, disabled }) {
  const options = [
    { value: 'easy', label: 'Easy', color: 'from-green-500 to-emerald-600' },
    { value: 'medium', label: 'Medium', color: 'from-yellow-500 to-orange-500' },
    { value: 'hard', label: 'Hard', color: 'from-red-500 to-rose-600' }
  ];

  return (
    <div className="flex justify-center gap-2 mb-6">
      {options.map(opt => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          disabled={disabled}
          className={`
            px-4 py-2 rounded-full text-sm font-semibold
            transition-all duration-200
            ${difficulty === opt.value
              ? `bg-gradient-to-r ${opt.color} text-white shadow-lg scale-105`
              : 'bg-slate-800/50 text-slate-400 hover:bg-slate-700/50 border border-slate-700/50'}
            ${disabled ? 'opacity-50 cursor-not-allowed' : 'active:scale-95'}
          `}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

function GameStatus({ winner, isDraw, isBotThinking, onReset }) {
  if (winner || isDraw) {
    const playerWon = winner === 'X';
    const botWon = winner === 'O';
    
    return (
      <div 
        className="text-center mb-6"
        style={{ animation: 'slideUp 0.4s ease' }}
      >
        <div className={`
          inline-flex flex-col items-center gap-3 px-8 py-4 rounded-3xl border-2
          ${playerWon 
            ? 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 border-green-500/50' 
            : botWon 
              ? 'bg-gradient-to-r from-red-500/20 to-rose-500/20 border-red-500/50'
              : 'bg-gradient-to-r from-yellow-500/20 to-amber-500/20 border-yellow-500/50'}
        `}>
          {playerWon && (
            <>
              <span className="text-4xl">🎉</span>
              <span className="text-green-300 text-xl font-bold">You Win!</span>
            </>
          )}
          {botWon && (
            <>
              <span className="text-4xl">🤖</span>
              <span className="text-red-300 text-xl font-bold">Bot Wins!</span>
            </>
          )}
          {isDraw && (
            <>
              <span className="text-4xl">🤝</span>
              <span className="text-yellow-300 text-xl font-bold">It's a Draw!</span>
            </>
          )}
          <button
            onClick={onReset}
            className="mt-2 px-6 py-2 bg-white/10 hover:bg-white/20 
                     text-white font-semibold rounded-full
                     transition-all duration-200 active:scale-95
                     border border-white/20 hover:border-white/40"
          >
            Play Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="text-center mb-6">
      <div className={`
        inline-flex items-center gap-3 px-6 py-3 rounded-2xl
        ${isBotThinking 
          ? 'bg-teal-500/10 border border-teal-500/30' 
          : 'bg-slate-800/30 border border-slate-700/30'}
      `}>
        {isBotThinking ? (
          <>
            <div className="flex gap-1">
              <div className="w-2 h-2 bg-teal-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="w-2 h-2 bg-teal-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="w-2 h-2 bg-teal-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
            <span className="text-teal-300 font-medium">Bot is thinking...</span>
          </>
        ) : (
          <>
            <span className="text-slate-300 font-medium">Your turn</span>
            <XMark animate={false} />
          </>
        )}
      </div>
    </div>
  );
}

export default function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);
  const [scores, setScores] = useState({ player: 0, bot: 0, draws: 0 });
  const [lastPlayed, setLastPlayed] = useState(null);
  const [gameEnded, setGameEnded] = useState(false);
  const [difficulty, setDifficulty] = useState('medium');
  const [isBotThinking, setIsBotThinking] = useState(false);

  const result = calculateWinner(board);
  const winner = result?.winner;
  const winningLine = result?.line || [];
  const isDraw = !winner && board.every(cell => cell !== null);

  // Trigger bot move when it's bot's turn
  useEffect(() => {
    if (!isPlayerTurn && !gameEnded && !winner && !isDraw) {
      // Add delay for more natural feel
      const thinkingTime = 500 + Math.random() * 700;

      const timeoutId = setTimeout(() => {
        setIsBotThinking(true);
        const botMove = getBotMove(board, difficulty);

        if (botMove !== null) {
          const newBoard = [...board];
          newBoard[botMove] = 'O';
          setBoard(newBoard);
          setLastPlayed(botMove);
          setIsPlayerTurn(true);
        }

        setIsBotThinking(false);
      }, thinkingTime);

      return () => clearTimeout(timeoutId);
    }
  }, [isPlayerTurn, gameEnded, winner, isDraw, board, difficulty]);

  // Handle game end
  useEffect(() => {
    if ((winner || isDraw) && !gameEnded) {
      setTimeout(() => {
        setGameEnded(true);
        setScores(prev => ({
          ...prev,
          ...(winner === 'X'
            ? { player: prev.player + 1 }
            : winner === 'O'
              ? { bot: prev.bot + 1 }
              : { draws: prev.draws + 1 })
        }));
      }, 0);
    }
  }, [winner, isDraw, gameEnded]);

  const handleClick = (index) => {
    if (board[index] || winner || !isPlayerTurn || isBotThinking) return;

    const newBoard = [...board];
    newBoard[index] = 'X';
    setBoard(newBoard);
    setLastPlayed(index);
    setIsPlayerTurn(false);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsPlayerTurn(true);
    setLastPlayed(null);
    setGameEnded(false);
    setIsBotThinking(false);
  };

  const resetScores = () => {
    resetGame();
    setScores({ player: 0, bot: 0, draws: 0 });
  };

  const handleDifficultyChange = (newDifficulty) => {
    setDifficulty(newDifficulty);
    resetGame();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col items-center justify-center p-4 overflow-hidden">
      {/* Install Prompt */}
      <InstallPrompt />

      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-72 h-72 bg-red-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-72 h-72 bg-teal-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Title */}
        <div className="text-center mb-6">
          <h1 
            className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-purple-400 to-teal-400"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            TIC TAC TOE
          </h1>
          <p className="text-slate-500 text-sm mt-1 tracking-widest flex items-center justify-center gap-2">
            <span>VS</span>
            <BotIcon />
            <span>BOT</span>
          </p>
        </div>

        {/* Difficulty Selector */}
        <DifficultySelector 
          difficulty={difficulty} 
          onChange={handleDifficultyChange}
          disabled={isBotThinking}
        />

        {/* Score Board */}
        <ScoreBoard 
          scores={scores} 
          isPlayerTurn={isPlayerTurn} 
          gameOver={winner || isDraw}
        />

        {/* Game Status */}
        <GameStatus
          winner={winner}
          isDraw={isDraw}
          isBotThinking={isBotThinking}
          onReset={resetGame}
        />

        {/* Game Board */}
        <div 
          className="grid grid-cols-3 gap-3 p-4 rounded-3xl bg-slate-800/30 backdrop-blur-md border border-slate-700/50 shadow-2xl"
          style={{ animation: 'fadeIn 0.5s ease' }}
        >
          {board.map((cell, index) => (
            <Cell
              key={index}
              value={cell}
              onClick={() => handleClick(index)}
              isWinning={winningLine.includes(index)}
              index={index}
              lastPlayed={lastPlayed}
              disabled={!isPlayerTurn || isBotThinking}
            />
          ))}
        </div>

        {/* Reset Scores Button */}
        <div className="mt-6 text-center">
          <button
            onClick={resetScores}
            className="text-slate-500 hover:text-slate-300 text-sm font-medium
                     transition-colors duration-200 px-4 py-2 rounded-full
                     hover:bg-slate-800/50"
          >
            Reset All Scores
          </button>
        </div>
      </div>

      {/* Keyframe animations */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;900&display=swap');
        
        @keyframes drawX {
          to {
            stroke-dashoffset: 0;
          }
        }
        
        @keyframes drawO {
          to {
            stroke-dashoffset: 0;
          }
        }
        
        @keyframes popIn {
          0% {
            transform: scale(0.8);
            opacity: 0;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
        
        @keyframes slideUp {
          0% {
            transform: translateY(20px);
            opacity: 0;
          }
          100% {
            transform: translateY(0);
            opacity: 1;
          }
        }
        
        @keyframes fadeIn {
          0% {
            opacity: 0;
            transform: scale(0.95);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
}
