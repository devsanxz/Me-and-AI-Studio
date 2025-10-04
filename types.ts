import type { ReactElement } from 'react';

export interface ColorPalette {
  background: string;
  foreground: string;
  cursor: string;
  accent: string;
  
  black: string;
  red: string;
  green: string;
  yellow: string;
  blue: string;
  magenta: string;
  cyan: string;
  white: string;

  brightBlack: string;
  brightRed: string;
  brightGreen: string;
  brightYellow: string;
  brightBlue: string;
  brightMagenta: string;
  brightCyan: string;
  brightWhite: string;
}

export type ColorName = keyof ColorPalette;

export interface Application {
  key: string;
  name: string;
  fileType: string;
  // Fix: Use `ReactElement` instead of `JSX.Element`, as the `JSX` namespace is not automatically available in `.ts` files.
  icon: ReactElement;
}