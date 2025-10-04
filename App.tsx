
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import type { ColorPalette, ColorName } from './types';
import { INITIAL_COLORS } from './constants';
import { generateConfig } from './services/configGenerator';
import { ColorPaletteEditor } from './components/ColorPaletteEditor';
import { AppSelector } from './components/AppSelector';
import { OutputDisplay } from './components/OutputDisplay';

function App() {
  const [colors, setColors] = useState<ColorPalette>(INITIAL_COLORS);
  const [selectedApp, setSelectedApp] = useState<string>('vscode');
  
  const handleColorChange = useCallback((name: ColorName, value: string) => {
    setColors(prevColors => ({
      ...prevColors,
      [name]: value,
    }));
  }, []);

  const handleSelectApp = useCallback((key: string) => {
    setSelectedApp(key);
  }, []);

  const generatedConfig = useMemo(() => {
    return generateConfig(selectedApp, colors);
  }, [selectedApp, colors]);

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <header className="text-center mb-8">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
          Universal Config <span className="text-brand-accent">Generator</span>
        </h1>
        <p className="mt-2 text-lg text-slate-400 max-w-2xl mx-auto">
          Create a beautiful color scheme once, and export it for all your favorite tools.
        </p>
      </header>
      
      <main className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
        <div className="space-y-8">
          <AppSelector selectedAppKey={selectedApp} onSelectApp={handleSelectApp} />
          <ColorPaletteEditor colors={colors} onColorChange={handleColorChange} />
        </div>
        
        <div className="min-h-[600px] lg:h-auto">
          <OutputDisplay configText={generatedConfig} selectedAppKey={selectedApp} />
        </div>
      </main>

      <footer className="text-center mt-12 py-6 border-t border-slate-700">
        <p className="text-slate-500">Built with React, TypeScript, and Tailwind CSS.</p>
      </footer>
    </div>
  );
}

export default App;
