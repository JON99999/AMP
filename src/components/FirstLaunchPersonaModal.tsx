import React from 'react';
import { Monitor, X } from 'lucide-react';
import { Show } from '../types';
import { MachinePersonaSection } from './MachinePersonaSection';
import { saveMachinePersona } from '../lib/machinePersona';

export interface FirstLaunchPersonaModalProps {
  isOpen: boolean;
  shows: Show[];
  onClose: () => void;
}

export const FirstLaunchPersonaModal: React.FC<FirstLaunchPersonaModalProps> = ({
  isOpen,
  shows,
  onClose,
}) => {
  if (!isOpen) return null;

  const handleSkip = () => {
    saveMachinePersona({ dismissedFirstLaunch: true });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[68] flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-2 sm:p-5 text-left"
      onClick={handleSkip}
    >
      <div
        className="bg-white rounded-xl w-full max-w-lg max-h-[92vh] shadow-2xl border-2 border-blue-600 overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-3 py-2 sm:px-4 sm:py-3 bg-blue-600 text-white flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
            <Monitor className="w-4 h-4 shrink-0" />
            <h2 className="text-xs sm:text-sm font-black uppercase tracking-wider truncate">
              Computer ID
            </h2>
          </div>
          <button
            type="button"
            onClick={handleSkip}
            className="p-1 rounded hover:bg-black/20 text-white cursor-pointer shrink-0"
            title="Skip for now"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-2.5 sm:p-4 space-y-2.5 sm:space-y-3 overflow-y-auto flex-1 min-h-0 custom-scrollbar">
          <p className="text-xs text-slate-600 leading-snug">
            Information for Logs.
          </p>

          <MachinePersonaSection shows={shows} compact={true} hideHeader={true} hideIntroCopy={true} onSaved={onClose} />
        </div>

        <div className="px-3 py-2 sm:px-4 sm:py-2.5 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2 shrink-0">
          <span className="text-[11px] sm:text-xs text-slate-500 leading-tight">
            (Edit in Help / Reset)
          </span>
          <button
            type="button"
            onClick={handleSkip}
            title="Skip for now"
            className="w-full sm:w-auto px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 rounded text-xs font-black uppercase tracking-wider cursor-pointer shrink-0 text-center"
          >
            Skip
          </button>
        </div>
      </div>
    </div>
  );
};
