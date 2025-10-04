import React from 'react';
import type { ColorName } from '../types';

interface ColorPickerProps {
  name: ColorName;
  label: string;
  color: string;
  onChange: (name: ColorName, value: string) => void;
}

export const ColorPicker: React.FC<ColorPickerProps> = ({ name, label, color, onChange }) => {
  const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(name, e.target.value);
  };

  return (
    <div className="flex flex-col items-start space-y-2">
      <label htmlFor={name} className="text-sm font-medium text-slate-300 capitalize">
        {label}
      </label>
      <div className="relative flex items-center">
        {/* Fix: Removed inline style prop as its logic is now handled by the `<style>` tag below. */}
        <input
          id={name}
          type="color"
          value={color}
          onChange={handleColorChange}
          className="w-10 h-10 p-0 border-none cursor-pointer appearance-none bg-transparent"
        />
         <span className="ml-3 text-sm font-mono text-slate-400 uppercase">{color}</span>
      </div>
      {/* Fix: Replaced non-standard `<style jsx>` with a standard `<style>` tag to resolve the error. Styles are scoped using a unique ID. */}
      <style>{`
        #${name}::-webkit-color-swatch-wrapper {
          padding: 0;
        }
        #${name}::-webkit-color-swatch {
          border: 2px solid #475569;
          border-radius: 0.375rem;
        }
        #${name} {
          background-color: ${color};
          border-radius: 0.375rem;
        }
      `}</style>
    </div>
  );
};