
import React, { useState, useCallback } from 'react';
import { SUPPORTED_APPS } from '../constants';

interface OutputDisplayProps {
  configText: string;
  selectedAppKey: string;
}

const CopyIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
);
const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
);
const DownloadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
);


const getFilenameForApp = (appKey: string): string => {
    switch (appKey) {
        case 'vscode': return 'settings.json';
        case 'windows-terminal': return 'theme.json';
        case 'iterm2': return 'theme.itermcolors';
        case 'alacritty': return 'alacritty_theme.yml';
        case 'hyper': return 'hyper_theme.js';
        case 'slack': return 'slack_theme.txt';
        case 'shell-variables': return 'colors.sh';
        case 'zsh': return 'prompt.zsh-theme';
        case 'zsh-syntax-highlighting': return 'zsh-syntax-highlighting.zsh';
        case 'hyprland-v0.51.1': return 'hyprland-theme-v0.51.1.conf';
        case 'hyprland-v0.29.1': return 'hyprland-theme-v0.29.1.conf';
        case 'foot': return 'foot.ini';
        default: return 'config.txt';
    }
}

export const OutputDisplay: React.FC<OutputDisplayProps> = ({ configText, selectedAppKey }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(configText).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    });
  }, [configText]);

  const handleDownload = useCallback(() => {
    const blob = new Blob([configText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = getFilenameForApp(selectedAppKey);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [configText, selectedAppKey]);

  const selectedApp = SUPPORTED_APPS.find(app => app.key === selectedAppKey);

  return (
    <div className="bg-brand-secondary/50 rounded-lg overflow-hidden h-full flex flex-col">
      <div className="flex justify-between items-center p-4 bg-slate-900/50 border-b border-slate-700">
        <h3 className="font-semibold text-slate-200">Generated Config: <span className="font-bold text-brand-accent">{selectedApp?.name}</span></h3>
        <div className="flex items-center space-x-2">
            <button
                onClick={handleDownload}
                className="flex items-center space-x-2 bg-slate-700 hover:bg-slate-600 text-slate-200 px-3 py-1.5 rounded-md text-sm transition-colors"
            >
                <DownloadIcon/>
                <span>Download</span>
            </button>
            <button
                onClick={handleCopy}
                className="flex items-center space-x-2 bg-brand-accent hover:bg-violet-500 text-brand-primary font-semibold px-3 py-1.5 rounded-md text-sm transition-colors w-24 justify-center"
            >
                {isCopied ? <CheckIcon/> : <CopyIcon/>}
                <span>{isCopied ? 'Copied!' : 'Copy'}</span>
            </button>
        </div>
      </div>
      <div className="p-4 overflow-auto flex-grow">
        <pre className="text-sm font-mono text-slate-300 whitespace-pre-wrap">
          <code>{configText}</code>
        </pre>
      </div>
    </div>
  );
};