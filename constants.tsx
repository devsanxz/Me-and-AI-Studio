
import React from 'react';
import type { ColorPalette, Application } from './types';

export const INITIAL_COLORS: ColorPalette = {
  background: '#0F172A',
  foreground: '#E2E8F0',
  cursor: '#8B5CF6',
  accent: '#8B5CF6',
  
  black: '#1E293B',
  red: '#F43F5E',
  green: '#22C55E',
  yellow: '#FACC15',
  blue: '#3B82F6',
  magenta: '#A855F7',
  cyan: '#22D3EE',
  white: '#F1F5F9',
  
  brightBlack: '#475569',
  brightRed: '#FB7185',
  brightGreen: '#4ADE80',
  brightYellow: '#FDE047',
  brightBlue: '#60A5FA',
  brightMagenta: '#C084FC',
  brightCyan: '#67E8F9',
  brightWhite: '#FFFFFF',
};

export const SUPPORTED_APPS: Application[] = [
  {
    key: 'vscode',
    name: 'VS Code',
    fileType: 'JSON',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18.4238 2.92308L10.5152 14.7692L7.33069 11.6615L2 16.8462L8.53838 22L11.5384 18.9231L22 6.84615L18.4238 2.92308Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    key: 'windows-terminal',
    name: 'Windows Terminal',
    fileType: 'JSON',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M2 5H22V19H2V5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M5 8L10 12L5 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    key: 'iterm2',
    name: 'iTerm2',
    fileType: 'iTermColors',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="2"/>
        <line x1="7" y1="8" x2="9" y2="8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    key: 'alacritty',
    name: 'Alacritty',
    fileType: 'YAML',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 16L12 4L20 16H4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M8 20H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    key: 'foot',
    name: 'Foot Terminal',
    fileType: 'INI',
    icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="2"/>
            <path d="M7 9L10 12L7 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <line x1="12" y1="15" x2="16" y2="15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
    ),
  },
  {
    key: 'hyper',
    name: 'Hyper',
    fileType: 'JavaScript',
    icon: (
       <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
         <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
         <path d="M12 3V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
         <path d="M3 12H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
       </svg>
    ),
  },
  {
    key: 'slack',
    name: 'Slack',
    fileType: 'Theme String',
    icon: (
       <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
         <path d="M8 12C8 10.8954 8.89543 10 10 10H14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
         <path d="M12 8C13.1046 8 14 8.89543 14 10V14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
         <path d="M16 12C16 13.1046 15.1046 14 14 14H10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
         <path d="M12 16C10.8954 16 10 15.1046 10 14V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
         <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
       </svg>
    ),
  },
  {
    key: 'shell-variables',
    name: 'Shell Variables',
    fileType: 'Shell Script',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 8L10 12L6 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 17H18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    key: 'zsh',
    name: 'Zsh Prompt',
    fileType: 'Zsh Script',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 7V17C4 18.1046 4.89543 19 6 19H18C19.1046 19 20 18.1046 20 17V7C20 5.89543 19.1046 5 18 5H6C4.89543 5 4 5.89543 4 7Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
          <path d="M12 8V16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M9 10.5C10.6569 10.5 12 9.15685 12 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M15 13.5C13.3431 13.5 12 14.8431 12 16.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    key: 'zsh-syntax-highlighting',
    name: 'Zsh Syntax Highlighting',
    fileType: 'Zsh Script',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 7V17C4 18.1046 4.89543 19 6 19H18C19.1046 19 20 18.1046 20 17V7C20 5.89543 19.1046 5 18 5H6C4.89543 5 4 5.89543 4 7Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M7 9H12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.7"/>
        <path d="M7 12H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.5"/>
        <path d="M7 15H10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.9"/>
      </svg>
    ),
  },
  {
    key: 'hyprland-v0.51.1',
    name: 'Hyprland (v0.51.1+)',
    fileType: 'Conf',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="8" height="8" rx="1" stroke="currentColor" strokeWidth="2"/>
        <rect x="13" y="3" width="8" height="8" rx="1" stroke="currentColor" strokeWidth="2"/>
        <rect x="3" y="13" width="18" height="8" rx="1" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ),
  },
  {
    key: 'hyprland-v0.29.1',
    name: 'Hyprland (v0.29.1)',
    fileType: 'Conf',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="8" height="8" rx="1" stroke="currentColor" strokeWidth="2"/>
        <rect x="13" y="3" width="8" height="8" rx="1" stroke="currentColor" strokeWidth="2"/>
        <rect x="3" y="13" width="18" height="8" rx="1" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ),
  },
];