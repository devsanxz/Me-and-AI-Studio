
import React from 'react';
import { ColorPicker } from './ColorPicker';
import type { ColorPalette, ColorName } from '../types';

interface ColorPaletteEditorProps {
  colors: ColorPalette;
  onColorChange: (name: ColorName, value: string) => void;
}

const COLOR_GROUPS: { title: string; keys: ColorName[] }[] = [
  {
    title: 'Core',
    keys: ['background', 'foreground', 'cursor', 'accent'],
  },
  {
    title: 'Normal',
    keys: ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white'],
  },
  {
    title: 'Bright',
    keys: ['brightBlack', 'brightRed', 'brightGreen', 'brightYellow', 'brightBlue', 'brightMagenta', 'brightCyan', 'brightWhite'],
  },
];

export const ColorPaletteEditor: React.FC<ColorPaletteEditorProps> = ({ colors, onColorChange }) => {
  return (
    <div className="p-6 bg-brand-secondary/50 rounded-lg space-y-8">
      {COLOR_GROUPS.map(({ title, keys }) => (
        <div key={title}>
          <h3 className="text-lg font-semibold text-brand-accent mb-4 border-b border-slate-600 pb-2">{title} Colors</h3>
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-6">
            {keys.map((name) => (
              <ColorPicker
                key={name}
                name={name}
                label={name.replace(/([A-Z])/g, ' $1')}
                color={colors[name]}
                onChange={onColorChange}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
