import React, { useState } from 'react';
import { Check, Copy, Download, X } from 'lucide-react';
import { User } from '../firebase';
import {
  EditorMode,
  ModalKind,
  SavedProject,
} from '../types/ide';
import {
  generateStandaloneAppHtml,
  STARTER_TEMPLATES,
  StarterTemplate,
} from '../data/projectFiles';

interface ActionModalProps {
  modal: ModalKind;
  onClose: () => void;
  user: User | null;
  activeHtmlContent: string;
  savedProjects: SavedProject[];
  currentProjectId: string;
  onApplyTemplate: (template: StarterTemplate) => void;
  onCreateProject: (name: string, mode: EditorMode) => void;
  onSelectProject: (projectId: string) => void;
  onNotify: (message: string) => void;
  onOpenLogin: () => void;
  onSignOut: () => void;
}

export const ActionModal: React.FC<ActionModalProps> = ({
  modal,
  onClose,
  user,
  activeHtmlContent,
  savedProjects,
  currentProjectId,
  onApplyTemplate,
  onCreateProject,
  onSelectProject,
  onNotify,
  onOpenLogin,
  onSignOut,
}) => {
  const [htmlTab, setHtmlTab] = useState<'app' | 'project'>('app');
  const [copied, setCopied] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectMode, setNewProjectMode] = useState<EditorMode>('html');

  if (!modal) return null;

  const displayedHtml =
    htmlTab === 'app'
      ? generateStandaloneAppHtml(activeHtmlContent)
      : activeHtmlContent;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(displayedHtml);
      setCopied(true);
      onNotify('HTML code copied to clipboard.');
      setTimeout(() => setCopied(false), 1800);
    } catch {
      onNotify('Copy failed. Select the code and press Ctrl+C.');
    }
  };

  const handleDownloadHtml = () => {
    const blob = new Blob([displayedHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = htmlTab === 'app' ? 'codebuilder-app.html' : 'index.html';
    link.click();
    URL.revokeObjectURL(url);
    onNotify(`Downloaded ${link.download}`);
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newProjectName.trim();
    if (!trimmed) return;
    onCreateProject(trimmed, newProjectMode);
    setNewProjectName('');
    onClose();
  };

  const titleMap: Record<Exclude<ModalKind, null>, string> = {
    'export-html': 'Standalone HTML5 Code',
    templates: 'Starter Templates',
    'new-project': 'Create New Project',
    'open-project': 'Saved Projects',
    docs: 'CodeBuilder Documentation',
    deploy: 'Play Store & Web Deployment',
    settings: 'Workspace Settings',
    premium: 'CodeBuilder Pro',
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={titleMap[modal]}
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="w-full max-w-3xl max-h-[85vh] bg-[#0f1624] border border-slate-800 rounded-xl shadow-2xl flex flex-col overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between gap-4">
          <h2 className="text-base font-bold text-white">{titleMap[modal]}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-4 text-sm text-slate-300">
          {modal === 'export-html' && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-1 p-1 bg-[#0b101b] border border-slate-800 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setHtmlTab('app')}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
                      htmlTab === 'app'
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Full App (codebuilder.html)
                  </button>
                  <button
                    type="button"
                    onClick={() => setHtmlTab('project')}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
                      htmlTab === 'project'
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Active Preview (index.html)
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 text-xs font-medium text-white cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy HTML'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadHtml}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download .html</span>
                  </button>
                </div>
              </div>

              <pre className="w-full h-80 p-4 rounded-lg bg-[#090e18] border border-slate-800 font-mono text-xs text-slate-200 overflow-auto leading-5">
                {displayedHtml}
              </pre>
            </>
          )}

          {modal === 'templates' && (
            <div className="grid sm:grid-cols-2 gap-3">
              {STARTER_TEMPLATES.map((tpl) => (
                <div
                  key={tpl.id}
                  className="p-4 rounded-lg border border-slate-800 bg-[#0b101b] flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="text-xs text-blue-400 font-medium mb-1">
                      {tpl.category}
                    </div>
                    <h3 className="text-sm font-semibold text-white">{tpl.name}</h3>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                      {tpl.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onApplyTemplate(tpl);
                      onClose();
                    }}
                    className="w-full py-2 px-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold cursor-pointer"
                  >
                    Use Template
                  </button>
                </div>
              ))}
            </div>
          )}

          {modal === 'new-project' && (
            <form onSubmit={handleCreateSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Project Name
                </label>
                <input
                  type="text"
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                  placeholder="e.g. PortfolioApp"
                  required
                  className="w-full px-3 py-2 rounded-lg bg-[#0b101b] border border-slate-700 text-sm text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <span className="block text-xs font-medium text-slate-300 mb-1.5">
                  Default Target Mode
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setNewProjectMode('html')}
                    className={`py-2.5 px-3 rounded-lg border text-xs font-semibold cursor-pointer ${
                      newProjectMode === 'html'
                        ? 'border-blue-500 bg-blue-600/15 text-white'
                        : 'border-slate-800 bg-[#0b101b] text-slate-400'
                    }`}
                  >
                    HTML5 Web App
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewProjectMode('flutter')}
                    className={`py-2.5 px-3 rounded-lg border text-xs font-semibold cursor-pointer ${
                      newProjectMode === 'flutter'
                        ? 'border-blue-500 bg-blue-600/15 text-white'
                        : 'border-slate-800 bg-[#0b101b] text-slate-400'
                    }`}
                  >
                    Flutter Mobile UI
                  </button>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-lg border border-slate-700 text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white cursor-pointer"
                >
                  Create Project
                </button>
              </div>
            </form>
          )}

          {modal === 'open-project' && (
            <div className="space-y-2.5">
              {savedProjects.map((proj) => {
                const isCurrent = proj.id === currentProjectId;
                return (
                  <div
                    key={proj.id}
                    className="p-3.5 rounded-lg border border-slate-800 bg-[#0b101b] flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-sm font-semibold text-white">
                        {proj.name}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">
                        {proj.mode.toUpperCase()} · {proj.files.length} files · Updated {proj.updatedAt}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectProject(proj.id);
                        onClose();
                      }}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                        isCurrent
                          ? 'bg-slate-800 text-slate-300'
                          : 'bg-blue-600 hover:bg-blue-500 text-white'
                      }`}
                    >
                      {isCurrent ? 'Active' : 'Open'}
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {modal === 'docs' && (
            <div className="space-y-3 leading-relaxed text-xs sm:text-sm">
              <p>
                <strong className="text-white">HTML5 Live Editing:</strong> Select{' '}
                <code className="px-1.5 py-0.5 rounded bg-slate-800 text-orange-300">
                  web/index.html
                </code>{' '}
                or switch the editor mode to <strong className="text-white">HTML5</strong>. Every
                change updates the Live Preview frame immediately.
              </p>
              <p>
                <strong className="text-white">Export Standalone HTML:</strong> Click{' '}
                <strong className="text-white">HTML Code</strong> in the top bar to copy or download
                a single self-contained <code className="text-sky-300">.html</code> file of the
                entire CodeBuilder editor or your project page.
              </p>
              <p>
                <strong className="text-white">Terminal Commands:</strong> Run{' '}
                <code className="text-emerald-300">help</code>,{' '}
                <code className="text-emerald-300">flutter build apk</code>,{' '}
                <code className="text-emerald-300">flutter build aab</code>,{' '}
                <code className="text-emerald-300">ls</code>, or{' '}
                <code className="text-emerald-300">clear</code> inside the bottom console.
              </p>
            </div>
          )}

          {modal === 'deploy' && (
            <div className="space-y-3 text-xs sm:text-sm">
              <p className="text-slate-300">
                Prepare your release bundle for Google Play Console or static web hosting:
              </p>
              <div className="p-3.5 rounded-lg border border-slate-800 bg-[#0b101b] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-white">1. Signed Release AAB</span>
                  <span className="text-emerald-400 font-medium">Ready via Build AAB</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-medium text-white">2. Standalone HTML5 Bundle</span>
                  <span className="text-blue-400 font-medium">Ready via Export HTML</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  handleDownloadHtml();
                  onClose();
                }}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold cursor-pointer"
              >
                Download Deployable HTML Package
              </button>
            </div>
          )}

          {modal === 'settings' && (
            <div className="space-y-3 text-xs sm:text-sm">
              <div className="p-3.5 rounded-lg border border-slate-800 bg-[#0b101b] flex items-center justify-between gap-3">
                <div>
                  <div className="font-semibold text-white">
                    {user ? user.displayName || 'Signed-in Developer' : 'Guest Workspace'}
                  </div>
                  <div className="text-slate-400 text-xs mt-0.5">
                    {user
                      ? `${user.email || 'Authenticated account'} · Firebase Auth`
                      : 'Not signed in · Local browser storage'}
                  </div>
                </div>
                {user ? (
                  <button
                    type="button"
                    onClick={() => {
                      onSignOut();
                      onClose();
                    }}
                    className="px-3 py-1.5 rounded-lg border border-slate-700 hover:bg-slate-800 text-xs font-medium text-slate-200 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Sign Out
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenLogin();
                    }}
                    className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Sign In
                  </button>
                )}
              </div>
              <div className="p-3.5 rounded-lg border border-slate-800 bg-[#0b101b] flex items-center justify-between">
                <div>
                  <div className="font-semibold text-white">Editor Tab Size</div>
                  <div className="text-slate-400 text-xs mt-0.5">2 Spaces · UTF-8 · LF</div>
                </div>
                <span className="text-xs font-medium text-emerald-400">Auto-save Active</span>
              </div>
            </div>
          )}

          {modal === 'premium' && (
            <div className="space-y-4">
              <p className="text-slate-300 text-sm">
                Unlock unlimited cloud build minutes, custom signing keystores, and GitHub sync with CodeBuilder Pro.
              </p>
              <div className="grid sm:grid-cols-2 gap-3 text-xs">
                <div className="p-4 rounded-lg border border-slate-800 bg-[#0b101b] space-y-1.5">
                  <div className="font-bold text-white text-sm">Starter Workspace</div>
                  <div className="text-slate-400">Free · Browser editing & local HTML export</div>
                </div>
                <div className="p-4 rounded-lg border border-amber-500/40 bg-amber-500/10 space-y-1.5">
                  <div className="font-bold text-amber-300 text-sm">Pro Cloud Runner</div>
                  <div className="text-slate-200">Dedicated APK/AAB signing & Play Store deploy</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
