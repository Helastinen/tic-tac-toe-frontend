import React from "react";

//* Enums
export enum PlayerMark {
  X = "X",
  O = "O"
};
export enum GameStatus {
  Aborted = "aborted",
  CompletedWinner = "completed_with_winner",
  CompletedTie = "completed_with_tie"
};

export enum GridBoardType {
  Interactive = "interactive",
  MoveHistory = "moveHistory"
};

export enum Difficulty {
  easy = "Easy",
  medium = "Medium",
  hard = "Hard"
}

export type Nullable<T> = T | null;
export type Optional<T> = T | undefined;

//* Validation
export type Errors = Record<string, boolean>;
export type HelperTexts = Record<string, string>;

//* Grid
export type Cell = Nullable<PlayerMark>;
export type GameBoard = Cell[];
export type MoveHistoryType = Cell[][];

export type WinningLine = number[];
export type WinningLines = number[][];
export type WinningResult = null | {
  cell: Cell;
  winningLine: WinningLine;
};
export type Players = {
  playerOne: string;
  playerTwo: string;
};

//* Stats
export interface AllGameStats {
  totalGames: number;
  wins: number;
  ties: number;
  aborted: number;
  averageGameLength: number;
}

export interface SoloGameStats {
  easy: DifficultyStats;
  medium: DifficultyStats;
  hard: DifficultyStats;
  summary: DifficultyStats;
}

export interface DifficultyStats {
  totalSoloGames: number;
  humanWins: number;
  computerWins: number;
  ties: number;
  aborted: number;
  averageGameLength: number;
}

export interface TwoPlayerGameStats {
  totalTwoPlayerGames: number;
  playerOneWins: number;
  playerTwoWins: number;
  ties: number;
  aborted: number;
  averageGameLength: number;
}

export interface TotalStats {
  allGames: AllGameStats;
  soloGames: SoloGameStats;
  twoPlayerGames: TwoPlayerGameStats;
}

export interface GameHistoryStats {
  playerOne: string | undefined;
  playerTwo: string | undefined;
  status: GameStatus;
  isSinglePlayerGame: boolean;
  difficulty?: Difficulty;
  winnerName?: string;
  winningMark?: Cell
  gameLengthInMoves?: number;
  computerWon?: boolean;
};

export interface GameStats {
  gameHistory: GameHistoryStats[];
  totalStats: TotalStats;
}

export interface StatsListItem {
  name: string;
  value: number | string;
  percentage?: number;
}

export interface GameStatsDialogProps {
  open: boolean;
  onClose: () => void;
  gameStats: GameStats | null;
};

export interface StatsTabPanelProps {
  children: React.ReactNode;
  value: number;
  index: number;
};

export interface GameStatsTabsProps {
  allGameStats: StatsListItem[];
  soloGameStats: StatsListItem[];
  twoPlayerGameStats: StatsListItem[];
}

export interface GameStatsListProps {
  statType: StatsListItem[];
}

//* COMPONENTS *//
export interface StatusProps {
  winningValue: Cell | undefined;
  currentPlayer: PlayerMark;
  players: Players;
  isSinglePlayerGame: boolean;
  grid: GameBoard;
  gameStarted: boolean;
  moveHistory: MoveHistoryType;
};

export interface SquareProps {
  winningLine: WinningLine | undefined;
  index: number;
  isLatestMove: boolean;
  value: Nullable<PlayerMark>;
  onSquareClick: () => void;
  disabled?: boolean;
  invalidMove?: boolean;
};

//* Grid
export interface InteractiveGridBoardProps {
  mode: GridBoardType.Interactive;
  grid: GameBoard;
  currentPlayer: PlayerMark;
  OnPlayerMove: (index: number) => void;
  winningLine?: WinningLine | undefined;
  disabled?: boolean;
  invalidMove?: boolean;
};

export interface MoveHistoryGridBoardProps {
  mode: GridBoardType.MoveHistory;
  grid: GameBoard;
  latestMove: number;
  disabled?: true;
  invalidMove?: boolean;
};

export type GridBoardProps = InteractiveGridBoardProps | MoveHistoryGridBoardProps;

export function isInteractiveGridBoardProps(
  props: GridBoardProps
): props is InteractiveGridBoardProps {
  return props.mode === GridBoardType.Interactive;
};

export interface MoveHistoryProps {
  moveHistory: MoveHistoryType;
  players: Players;
};

//* Player Setup Panel
export interface PlayerSetupPanelProps {
  players: Players;
  board: GameBoard;
  gameStats: GameStats | null;
  isSinglePlayerGame: boolean;
  setPlayers: React.Dispatch<React.SetStateAction<Players>>;
  setIsSinglePlayer: (singlePlayer: boolean) => void;
  difficulty: Difficulty;
  setDifficulty: (difficulty: Difficulty) => void;
  onStartGame: () => void;
  onAbortGame: (board: GameBoard) => void;
  gameStarted: boolean;
  fetchStats: () => Promise<void>;
};

export interface PlayerAndDifficultyFormsProps {
  players: Players;
  isSinglePlayerGame: boolean;
  errors: Errors;
  helperTexts: HelperTexts;
  difficulty: Difficulty;
  setDifficulty: (difficulty: Difficulty) => void;
  onStartGame: () => void;
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
};

export type PlayerKeys = "playerOne" | "playerTwo";

export interface PlayerNameFieldProps{
  errors: Errors;
  helperTexts: HelperTexts;
  playerKey: PlayerKeys;
  players: {
    playerOne: string;
    playerTwo: string;
  };
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export interface PlayerNameDisplayProps {
  players: Players;
  currentPlayer: PlayerMark;
  isSinglePlayerGame: boolean;
};

export interface PlayerNameRowProps {
  name: string | undefined;
  isCurrent: boolean;
  isComputer: boolean;
}

export interface GameModeControlsProps {
  board: GameBoard;
  gameStats: GameStats | null;
  onEditPlayers: () => void;
  onAbortGame: (board: GameBoard) => void;
  gameStarted: boolean;
  fetchStats: () => Promise<void>;
  setIsSinglePlayer: (singlePlayer: boolean) => void;
};

export interface DifficultySelectorProps {
  difficulty: Difficulty;
  setDifficulty: (difficulty: Difficulty) => void;
};

export interface GameInfoChipsProps {
  difficulty: Difficulty;
  isSinglePlayerGame: boolean;
  players: Players;
}

//* Ai
export interface TerminalStateDetectorProps {
  isTerminal: boolean;
  isDraw: boolean;
  winner: Nullable<PlayerMark>;
}

//* Other
export interface ErrorBannerProps {
  error: string | null;
  clearError: () => void;
}