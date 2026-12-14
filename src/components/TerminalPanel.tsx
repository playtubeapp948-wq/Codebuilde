import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  FileOutput,
  ScrollText,
  Terminal,
  Trash2,
} from 'lucide-react';
import { BottomTab, TerminalEntry } from '../types/ide';

interface TerminalPanelProps {
  activeTab: BottomTab;
  onSelectTab: (tab: BottomTab) => void;
  entries: TerminalEntry[];
  buildLogs: string[];
  problems: string[];
  outputLogs: string[];
  onExecuteCommand: (command: string) => void;
  onClearTerminal: () => void;
}

export const TerminalPanel: React.FC<TerminalPanelProps> = ({
  activeTab,
  onSelectTab,
  entries,
  buildLogs,
  problems,
  outputLogs,
  onExecuteCommand,
  onClearTerminal,
}) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim();
    if (!cmd) return;
    onExecuteCommand(cmd);
    setInput('');
  };

  const tabs: { id: BottomTab; label: string; icon: React.ReactNode }[] = [
    { id: 'terminal', label: 'Terminal', icon: <Terminal className="w-3.5 h-3.5" /> },
    { id: 'logs', label: 'Build Logs', icon: <ScrollText className="w-3.5 h-3.5" /> },
    {
      id: 'problems',
      label: `Problems (${problems.length})`,
      icon: <AlertCircle className="w-3.5 h-3.5" />,
    },
    { id: 'output', label: 'Output', icon: <FileOutput className="w-3.5 h-3.5" /> },
  ];

  return (
    <section
      aria-label="Developer console"
      className="h-full md:h-44 border-t border-slate-800/90 bg-[#090e18] flex flex-col shrink-0"
    >
      <div className="h-9 px-3 border-b border-slate-800/90 bg-[#0f1624] flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-1 overflow-x-auto">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-slate-800 text-white'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onClearTerminal}
          title="Clear console"
          aria-label="Clear console"
          className="p-1 rounded text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-3 font-mono text-xs leading-5">
        {activeTab === 'terminal' && (
          <div className="space-y-1">
            {entries.map((entry) => {
              const colorClass =
                entry.type === 'command'
                  ? 'text-slate-100'
                  : entry.type === 'success'
                  ? 'text-emerald-400'
                  : entry.type === 'warning'
                  ? 'text-amber-300'
                  : entry.type === 'error'
                  ? 'text-rose-400'
                  : 'text-sky-300';
              return (
                <div key={entry.id} className={`${colorClass} whitespace-pre-wrap`}>
                  {entry.text}
                </div>
              );
            })}

            <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1">
              <span className="text-emerald-400 font-semibold select-none">$</span>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a command (help, flutter build apk, html export, ls, clear)..."
                aria-label="Terminal command input"
                className="flex-1 bg-transparent text-slate-100 placeholder:text-slate-600 focus:outline-none"
              />
            </form>
          </div>
        )}

        {activeTab === 'logs' && (
          <div className="space-y-1 text-slate-300">
            {buildLogs.length === 0 ? (
              <div className="text-slate-500">No build logs yet. Trigger Build APK or Build AAB from the right panel.</div>
            ) : (
              buildLogs.map((line, i) => (
                <div key={i} className="whitespace-pre-wrap">
                  {line}
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'problems' && (
          <div className="space-y-1.5">
            {problems.length === 0 ? (
              <div className="flex items-center gap-2 text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>No syntax issues detected in workspace files.</span>
              </div>
            ) : (
              problems.map((prob, i) => (
                <div key={i} className="flex items-center gap-2 text-amber-300">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{prob}</span>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'output' && (
          <div className="space-y-1 text-slate-300">
            {outputLogs.map((line, i) => (
              <div key={i}>{line}</div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
