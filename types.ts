export interface QuoteState {
  prompt: string;
  fullResponse: string;
  selectedText: string;
  timestamp: Date;
}

export interface CardConfig {
  theme: 'light' | 'dark' | 'paper';
  aspectRatio: 'square' | 'portrait';
  showPrompt: boolean;
  blurStrength: 'low' | 'medium' | 'high';
}

export type ThemeColors = {
  bg: string;
  textMain: string;
  textMuted: string;
  accent: string;
};