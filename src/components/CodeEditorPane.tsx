import React, { useRef } from 'react';
import {
  FileCode,
  FileText,
  Maximize2,
  Minimize2,
  PanelLeftOpen,
  Play,
  Plus,
  RotateCw,
  Smartphone,
  Monitor,
  Wand2,
  X,
} from 'lucide-react';
import { EditorMode, PreviewDevice, ProjectFile } from '../types/ide';

interface CodeEditorPaneProps {
  files: ProjectFile[];
  openTabIds: string[];
  activeFile: ProjectFile;
  editorMode: EditorMode;
  previewDevice: PreviewDevice;
  isExplorerOpen: boolean;
  isEditorMaximized: boolean;
  onShowExplorer: () => void;
  onChangeMode: (mode: EditorMode) => void;
  onSelectTab: (fileId: string) => void;
  onCloseTab: (fileId: string) => void;
  onAddNewTab: () => void;
  onChangeContent: (fileId: string, content: string) => void;
  onCursorChange: (line: number, col: number) => void;
  onRunPreview: () => void;
  onToggleDevice: () => void;
  onRotateDevice: () => void;
  onFormatCode: () => void;
  onToggleMaximize: () => void;
}

export const CodeEditorPane: React.FC<CodeEditorPaneProps> = ({
  files,
  openTabIds,
  activeFile,
  editorMode,
  previewDevice,
  isExplorerOpen,
  isEditorMaximized,
  onShowExplorer,
  onChangeMode,
  onSelectTab,
  onCloseTab,
  onAddNewTab,
  onChangeContent,
  onCursorChange,
  onRunPreview,
  onToggleDevice,
  onRotateDevice,
  onFormatCode,
  onToggleMaximize,
}) => {
  const gutterRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const openTabs = openTabIds
    .map((id) => files.find((f) => f.id === id))
    .filter((f): f is ProjectFile => Boolean(f));

  const lines = activeFile.content.split('\n');

  const syncScroll = () => {
    if (gutterRef.current && textareaRef.current) {
      gutterRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  const updateCursor = () => {
    const el = textareaRef.current;
    if (!el) return;
    const pos = el.selectionStart || 0;
    const textBefore = el.value.slice(0, pos);
    const splitLines = textBefore.split('\n');
    const line = splitLines.length;
    const col = splitLines[splitLines.length - 1].length + 1;
    onCursorChange(line, col);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const el = e.currentTarget;
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const updated = el.value.slice(0, start) + '  ' + el.value.slice(end);
      onChangeContent(activeFile.id, updated);
      requestAnimationFrame(() => {
        el.selectionStart = el.selectionEnd = start + 2;
        updateCursor();
      });
    }
  };

  const renderTabIcon = (file: ProjectFile) => {
    if (file.language === 'html') return <FileCode className="w-3.5 h-3.5 text-orange-400 shrink-0" />;
    if (file.language === 'dart') return <FileCode className="w-3.5 h-3.5 text-sky-400 shrink-0" />;
    return <FileText className="w-3.5 h-3.5 text-slate-400 shrink-0" />;
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 min-w-0 bg-[#0c1220]">
      {/* Editor Top Bar: Language Mode + File Tabs + Toolbar */}
      <div className="h-11 border-b border-slate-800/90 bg-[#0f1624] px-2 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-1.5 min-w-0 overflow-x-auto">
          {!isExplorerOpen && (
            <button
              type="button"
              onClick={onShowExplorer}
              title="Show Project Explorer"
              aria-label="Show Project Explorer"
              className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors shrink-0 cursor-pointer"
            >
              <PanelLeftOpen className="w-4 h-4" />
            </button>
          )}

          {/* Mode Selector (HTML / Flutter) */}
          <div className="flex items-center bg-[#0b101b] border border-slate-800 rounded-md p-0.5 shrink-0">
            <button
              type="button"
              onClick={() => onChangeMode('html')}
              className={`px-2.5 py-1 rounded text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                editorMode === 'html'
                  ? 'bg-orange-500/20 text-orange-300'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              HTML5
            </button>
            <button
              type="button"
              onClick={() => onChangeMode('flutter')}
              className={`px-2.5 py-1 rounded text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                editorMode === 'flutter'
                  ? 'bg-sky-500/20 text-sky-300'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Flutter
            </button>
          </div>

          {/* Open File Tabs */}
          <div className="flex items-center gap-1 ml-1 overflow-x-auto">
            {openTabs.map((tab) => {
              const isActive = tab.id === activeFile.id;
              return (
                <div
                  key={tab.id}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-t-md border-b-2 text-xs transition-colors shrink-0 ${
                    isActive
                      ? 'bg-[#0c1220] text-white border-blue-500'
                      : 'text-slate-400 border-transparent hover:text-slate-200 hover:bg-slate-800/40'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectTab(tab.id)}
                    className="flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                  >
                    {renderTabIcon(tab)}
                    <span>{tab.name}</span>
                  </button>
                  {openTabs.length > 1 && (
                    <button
                      type="button"
                      onClick={() => onCloseTab(tab.id)}
                      aria-label={`Close ${tab.name}`}
                      className="p-0.5 rounded text-slate-500 hover:text-slate-200 cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>
              );
            })}

            <button
              type="button"
              onClick={onAddNewTab}
              title="New Scratch File"
              aria-label="New Scratch File"
              className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Editor Action Controls */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onRunPreview}
            title="Run & Refresh Live Preview"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span className="hidden sm:inline">Run</span>
          </button>

          <button
            type="button"
            onClick={onToggleDevice}
            title={previewDevice === 'mobile' ? 'Switch to Desktop Preview' : 'Switch to Mobile Preview'}
            aria-label="Toggle Preview Device"
            className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            {previewDevice === 'mobile' ? (
              <Smartphone className="w-3.5 h-3.5" />
            ) : (
              <Monitor className="w-3.5 h-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={onRotateDevice}
            title="Rotate Preview Orientation"
            aria-label="Rotate Preview"
            className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={onFormatCode}
            title="Format Code"
            aria-label="Format Code"
            className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <Wand2 className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={onToggleMaximize}
            title={isEditorMaximized ? 'Restore Split View' : 'Maximize Editor'}
            aria-label="Maximize Editor"
            className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            {isEditorMaximized ? (
              <Minimize2 className="w-3.5 h-3.5" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Main Code Area with Line Numbers */}
      <div className="flex-1 flex min-h-0 relative overflow-hidden">
        <div
          ref={gutterRef}
          aria-hidden="true"
          className="w-11 sm:w-12 py-4 pr-2.5 sm:pr-3 text-right font-mono text-sm md:text-[13px] leading-6 text-slate-500 bg-[#0b101b] border-r border-slate-800/70 select-none overflow-hidden tabular-nums shrink-0"
        >
          {lines.map((_, idx) => (
            <div key={idx}>{idx + 1}</div>
          ))}
        </div>

        <textarea
          ref={textareaRef}
          aria-label={`Code editor for ${activeFile.path}`}
          value={activeFile.content}
          onChange={(e) => {
            onChangeContent(activeFile.id, e.target.value);
            updateCursor();
          }}
          onScroll={syncScroll}
          onClick={updateCursor}
          onKeyUp={updateCursor}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          wrap="off"
          className="flex-1 w-full h-full p-3 sm:p-4 font-mono text-sm md:text-[13px] leading-6 text-slate-100 bg-[#0c1220] resize-none focus:outline-none overflow-auto caret-blue-400"
        />
      </div>
    </div>
  );
};
