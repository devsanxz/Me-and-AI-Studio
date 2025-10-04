
import React from 'react';
import { SUPPORTED_APPS } from '../constants';
import type { Application } from '../types';

interface AppSelectorProps {
  selectedAppKey: string;
  onSelectApp: (key: string) => void;
}

export const AppSelector: React.FC<AppSelectorProps> = ({ selectedAppKey, onSelectApp }) => {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-slate-200">Select Target Application</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {SUPPORTED_APPS.map((app: Application) => {
          const isSelected = app.key === selectedAppKey;
          const baseClasses = "flex flex-col items-center justify-center p-4 rounded-lg cursor-pointer transition-all duration-200 ease-in-out border-2";
          const selectedClasses = "bg-brand-accent/20 border-brand-accent text-brand-accent";
          const unselectedClasses = "bg-brand-secondary border-slate-600 hover:bg-brand-secondary/70 hover:border-slate-500";
          
          return (
            <div
              key={app.key}
              onClick={() => onSelectApp(app.key)}
              className={`${baseClasses} ${isSelected ? selectedClasses : unselectedClasses}`}
            >
              <div className="mb-2">{app.icon}</div>
              <span className="font-semibold text-sm">{app.name}</span>
              <span className="text-xs text-slate-400">{app.fileType}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
