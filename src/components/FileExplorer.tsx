import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  FileCode,
  FileText,
  Folder,
  FolderOpen,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { FileLanguage, ProjectFile } from '../types/ide';

interface FileExplorerProps {
  projectName: string;
  files: ProjectFile[];
  activeFileId: string;
  isOpen: boolean;
  onClose: () => void;
  onSelectFile: (fileId: string) => void;
  onCreateFile: (name: string, folder: string, language: FileLanguage) => void;
  onDeleteFile: (fileId: string) => void;
}

export const FileExplorer: React.FC<FileExplorerProps> = ({
  projectName,
  files,
  activeFileId,
  isOpen,
  onClose,
  onSelectFile,
  onCreateFile,
  onDeleteFile,
}) => {
  const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({
    root: true,
    web: true,
    lib: true,
    'lib/screens': true,
    'lib/widgets': true,
  });
  const [creatingFile, setCreatingFile] = useState(false);
  const [newFileName, setNewFileName] = useState('');

  if (!isOpen) return null;

  const toggleFolder = (key: string) => {
    setExpandedFolders((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newFileName.trim();
    if (!trimmed) return;

    const ext = trimmed.split('.').pop()?.toLowerCase();
    let language: FileLanguage = 'html';
    let folder = 'web';
    if (ext === 'dart') {
      language = 'dart';
      folder = 'lib';
    } else if (ext === 'css') {
      language = 'css';
      folder = 'web';
    } else if (ext === 'js') {
      language = 'javascript';
      folder = 'web';
    } else if (ext === 'yaml' || ext === 'yml') {
      language = 'yaml';
      folder = '';
    } else if (ext === 'md') {
      language = 'markdown';
      folder = '';
    }

    onCreateFile(trimmed, folder, language);
    setNewFileName('');
    setCreatingFile(false);
  };

  const renderFileIcon = (language: FileLanguage) => {
    if (language === 'html') return <FileCode className="w-3.5 h-3.5 text-orange-400 shrink-0" />;
    if (language === 'dart') return <FileCode className="w-3.5 h-3.5 text-sky-400 shrink-0" />;
    if (language === 'css') return <FileCode className="w-3.5 h-3.5 text-blue-400 shrink-0" />;
    if (language === 'javascript') return <FileCode className="w-3.5 h-3.5 text-amber-400 shrink-0" />;
    return <FileText className="w-3.5 h-3.5 text-slate-400 shrink-0" />;
  };

  const folderGroups = ['web', 'lib', 'lib/screens', 'lib/widgets'];
  const rootFiles = files.filter((f) => !f.folder);

  return (
    <aside className="w-full md:w-60 h-full border-r border-slate-800/90 bg-[#0f1624] flex flex-col shrink-0 select-none">
      <div className="h-11 px-3 border-b border-slate-800/90 flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-300 tracking-wide truncate">
          Project Explorer
        </span>
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => setCreatingFile((v) => !v)}
            title="New File"
            aria-label="New File"
            className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onClose}
            title="Hide Explorer"
            aria-label="Hide Explorer"
            className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {creatingFile && (
        <form onSubmit={handleCreateSubmit} className="p-2.5 border-b border-slate-800 bg-[#131c2e]">
          <input
            type="text"
            value={newFileName}
            onChange={(e) => setNewFileName(e.target.value)}
            placeholder="e.g. about.html or app.js"
            autoFocus
            className="w-full px-2.5 py-1.5 text-xs bg-[#0b101b] border border-slate-700 rounded text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
          />
          <div className="flex justify-end gap-1.5 mt-2">
            <button
              type="button"
              onClick={() => setCreatingFile(false)}
              className="px-2 py-1 text-[11px] text-slate-400 hover:text-slate-200 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-2.5 py-1 text-[11px] font-medium bg-blue-600 hover:bg-blue-500 text-white rounded cursor-pointer"
            >
              Create
            </button>
          </div>
        </form>
      )}

      <div className="flex-1 overflow-y-auto p-2 text-[13px]">
        <button
          type="button"
          onClick={() => toggleFolder('root')}
          className="w-full flex items-center gap-1.5 px-2 py-1.5 rounded text-slate-200 hover:bg-slate-800/60 font-medium cursor-pointer"
        >
          {expandedFolders.root ? (
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          ) : (
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          )}
          <FolderOpen className="w-4 h-4 text-amber-400 shrink-0" />
          <span className="truncate">{projectName}</span>
        </button>

        {expandedFolders.root && (
          <div className="mt-0.5 pl-3 space-y-0.5">
            {folderGroups.map((folderKey) => {
              const folderFiles = files.filter((f) => f.folder === folderKey);
              if (folderFiles.length === 0) return null;
              const isFolderOpen = expandedFolders[folderKey] ?? true;
              const displayName = folderKey.includes('/')
                ? folderKey.split('/').pop()
                : folderKey;
              const isNested = folderKey.includes('/');

              return (
                <div key={folderKey} className={isNested ? 'pl-3' : ''}>
                  <button
                    type="button"
                    onClick={() => toggleFolder(folderKey)}
                    className="w-full flex items-center gap-1.5 px-2 py-1.5 rounded text-slate-300 hover:bg-slate-800/50 cursor-pointer"
                  >
                    {isFolderOpen ? (
                      <ChevronDown className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    )}
                    {isFolderOpen ? (
                      <FolderOpen className="w-3.5 h-3.5 text-amber-400/90 shrink-0" />
                    ) : (
                      <Folder className="w-3.5 h-3.5 text-amber-400/90 shrink-0" />
                    )}
                    <span className="truncate text-xs font-medium">{displayName}</span>
                  </button>

                  {isFolderOpen && (
                    <div className="pl-4 space-y-0.5 mt-0.5">
                      {folderFiles.map((file) => {
                        const active = file.id === activeFileId;
                        return (
                          <div
                            key={file.id}
                            className={`group flex items-center justify-between rounded px-2 py-1.5 transition-colors ${
                              active
                                ? 'bg-blue-600/20 text-white'
                                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => onSelectFile(file.id)}
                              className="flex items-center gap-2 flex-1 min-w-0 text-left cursor-pointer"
                            >
                              {renderFileIcon(file.language)}
                              <span className="truncate text-xs">{file.name}</span>
                            </button>
                            {!file.isDefault && (
                              <button
                                type="button"
                                onClick={() => onDeleteFile(file.id)}
                                aria-label={`Delete ${file.name}`}
                                className="opacity-0 group-hover:opacity-100 p-0.5 text-slate-500 hover:text-red-400 cursor-pointer"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            {rootFiles.map((file) => {
              const active = file.id === activeFileId;
              return (
                <div
                  key={file.id}
                  className={`group flex items-center justify-between rounded px-2 py-1.5 transition-colors ${
                    active
                      ? 'bg-blue-600/20 text-white'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectFile(file.id)}
                    className="flex items-center gap-2 flex-1 min-w-0 text-left cursor-pointer"
                  >
                    {renderFileIcon(file.language)}
                    <span className="truncate text-xs">{file.name}</span>
                  </button>
                  {!file.isDefault && (
                    <button
                      type="button"
                      onClick={() => onDeleteFile(file.id)}
                      aria-label={`Delete ${file.name}`}
                      className="opacity-0 group-hover:opacity-100 p-0.5 text-slate-500 hover:text-red-400 cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </aside>
  );
};
