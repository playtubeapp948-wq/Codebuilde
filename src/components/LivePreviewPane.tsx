import React, { useState } from 'react';
import {
  Briefcase,
  Code2,
  Crown,
  FolderOpen,
  Home,
  Menu,
  Rocket,
  User,
  X,
} from 'lucide-react';
import { EditorMode, PreviewDevice } from '../types/ide';

interface LivePreviewPaneProps {
  editorMode: EditorMode;
  htmlCode: string;
  previewDevice: PreviewDevice;
  isLandscape: boolean;
  previewRevision: number;
  userName: string;
  userSubtitle: string;
  onChangeMode: (mode: EditorMode) => void;
  onOpenExportHtml: () => void;
  onTriggerBuild: () => void;
}

export const LivePreviewPane: React.FC<LivePreviewPaneProps> = ({
  editorMode,
  htmlCode,
  previewDevice,
  isLandscape,
  previewRevision,
  userName,
  userSubtitle,
  onChangeMode,
  onOpenExportHtml,
  onTriggerBuild,
}) => {
  const [mobileTab, setMobileTab] = useState<'home' | 'projects' | 'build' | 'profile'>('home');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const frameWidth =
    previewDevice === 'desktop'
      ? 'w-full h-full'
      : isLandscape
      ? 'w-full max-w-[360px] h-[250px]'
      : 'w-full max-w-[320px] xl:w-[280px] h-[520px] max-h-full';

  return (
    <section
      aria-label="Live Preview"
      className="w-full h-full xl:w-[340px] border-t xl:border-t-0 xl:border-l border-slate-800/90 bg-[#0b101b] flex flex-col shrink-0"
    >
      <div className="h-11 px-3.5 border-b border-slate-800/90 bg-[#0f1624] flex items-center justify-between gap-2 shrink-0">
        <span className="text-xs font-semibold text-slate-200 whitespace-nowrap">
          Live Preview
        </span>

        <div className="flex items-center gap-1 bg-[#0b101b] border border-slate-800 rounded-md p-0.5">
          <button
            type="button"
            onClick={() => onChangeMode('html')}
            className={`px-2 py-0.5 rounded text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
              editorMode === 'html'
                ? 'bg-blue-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            HTML
          </button>
          <button
            type="button"
            onClick={() => onChangeMode('flutter')}
            className={`px-2 py-0.5 rounded text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
              editorMode === 'flutter'
                ? 'bg-blue-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            App UI
          </button>
        </div>
      </div>

      <div className="flex-1 p-4 flex items-center justify-center overflow-auto">
        {editorMode === 'html' ? (
          <div
            className={`${frameWidth} ${
              previewDevice === 'mobile'
                ? 'rounded-[28px] border-[5px] border-slate-800 shadow-2xl'
                : 'rounded-xl border border-slate-800'
            } bg-white overflow-hidden transition-all duration-200 flex flex-col`}
          >
            {previewDevice === 'mobile' && (
              <div className="h-5 bg-slate-900 flex items-center justify-center shrink-0">
                <div className="w-16 h-1.5 rounded-full bg-slate-700" />
              </div>
            )}
            <iframe
              key={previewRevision}
              title="HTML Live Preview"
              srcDoc={htmlCode}
              sandbox="allow-scripts"
              className="w-full flex-1 bg-white border-0"
            />
          </div>
        ) : (
          <div
            className={`${frameWidth} rounded-[28px] border-[5px] border-slate-800 bg-white text-slate-900 shadow-2xl overflow-hidden flex flex-col relative transition-all duration-200`}
          >
            {/* Phone Notch */}
            <div className="h-5 bg-blue-600 flex items-center justify-center shrink-0">
              <div className="w-14 h-1.5 rounded-full bg-blue-800/70" />
            </div>

            {/* App Bar */}
            <div className="h-12 px-3.5 bg-blue-600 text-white flex items-center justify-between shrink-0">
              <button
                type="button"
                onClick={() => setDrawerOpen((v) => !v)}
                aria-label="Open App Menu"
                className="p-1 rounded hover:bg-blue-500/60 cursor-pointer"
              >
                <Menu className="w-4.5 h-4.5" />
              </button>
              <span className="text-sm font-bold tracking-tight">CodeBuilder</span>
              <button
                type="button"
                onClick={onOpenExportHtml}
                title="View HTML Source"
                aria-label="View HTML Source"
                className="p-1 rounded hover:bg-blue-500/60 cursor-pointer"
              >
                <Crown className="w-4 h-4 text-amber-300" />
              </button>
            </div>

            {/* Interactive Drawer Overlay */}
            {drawerOpen && (
              <div className="absolute inset-0 top-5 bg-slate-900/50 z-20 flex">
                <div className="w-48 bg-white h-full shadow-lg flex flex-col p-3 text-slate-800">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                    <span className="text-xs font-bold text-blue-600">Menu</span>
                    <button
                      type="button"
                      onClick={() => setDrawerOpen(false)}
                      className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="mt-2 space-y-1 text-xs">
                    {(['home', 'projects', 'build', 'profile'] as const).map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => {
                          setMobileTab(tab);
                          setDrawerOpen(false);
                        }}
                        className="w-full text-left px-2.5 py-2 rounded hover:bg-slate-100 capitalize font-medium cursor-pointer"
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Mobile Screen Content */}
            <div className="flex-1 overflow-y-auto bg-slate-50 px-4 py-5 flex flex-col items-center justify-between text-center">
              {mobileTab === 'home' && (
                <>
                  <div className="space-y-3 mt-1">
                    <div className="inline-flex items-center justify-center text-blue-600">
                      <Code2 className="w-10 h-10 stroke-[2.2]" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 leading-snug">
                      Welcome to CodeBuilder
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed max-w-[205px] mx-auto">
                      Code, Build and Share Your App with the Power of Cloud
                    </p>
                    <button
                      type="button"
                      onClick={() => setMobileTab('projects')}
                      className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <span>Get Started →</span>
                    </button>
                  </div>

                  {/* Clean Developer SVG Illustration */}
                  <div className="w-full mt-4 pt-2 flex flex-col items-center gap-2">
                    <svg
                      viewBox="0 0 220 110"
                      className="w-44 h-22"
                      aria-hidden="true"
                    >
                      <rect x="20" y="72" width="180" height="8" rx="4" fill="#cbd5e1" />
                      <circle cx="90" cy="34" r="14" fill="#1e293b" />
                      <path d="M68 72 C68 52, 112 52, 112 72 Z" fill="#2563eb" />
                      <rect x="74" y="54" width="44" height="26" rx="4" fill="#334155" />
                      <rect x="78" y="58" width="36" height="18" rx="2" fill="#93c5fd" />
                      <rect x="132" y="16" width="26" height="26" rx="6" fill="#dcfce7" stroke="#86efac" />
                      <text x="145" y="33" textAnchor="middle" fontSize="11" fontWeight="700" fill="#16a34a">
                        APK
                      </text>
                      <rect x="164" y="24" width="26" height="26" rx="6" fill="#fef3c7" stroke="#fcd34d" />
                      <text x="177" y="41" textAnchor="middle" fontSize="11" fontWeight="700" fill="#b45309">
                        JS
                      </text>
                      <rect x="148" y="48" width="32" height="22" rx="6" fill="#dbeafe" stroke="#93c5fd" />
                      <text x="164" y="63" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1d4ed8">
                        HTML
                      </text>
                    </svg>
                  </div>
                </>
              )}

              {mobileTab === 'projects' && (
                <div className="w-full text-left space-y-2.5">
                  <h3 className="text-sm font-bold text-slate-900">Your Projects</h3>
                  <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-1">
                    <div className="text-xs font-semibold text-slate-900">MyApp</div>
                    <div className="text-[11px] text-slate-500">HTML5 · Flutter Starter</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onChangeMode('html')}
                    className="w-full py-2 rounded-lg bg-blue-600 text-white text-xs font-semibold cursor-pointer"
                  >
                    Switch to HTML Preview
                  </button>
                </div>
              )}

              {mobileTab === 'build' && (
                <div className="w-full text-left space-y-3">
                  <h3 className="text-sm font-bold text-slate-900">Cloud Build</h3>
                  <p className="text-xs text-slate-600">
                    Compile your application into an installable APK or Play Store AAB bundle.
                  </p>
                  <button
                    type="button"
                    onClick={onTriggerBuild}
                    className="w-full py-2 rounded-lg bg-emerald-600 text-white text-xs font-semibold cursor-pointer"
                  >
                    Start Cloud Build
                  </button>
                </div>
              )}

              {mobileTab === 'profile' && (
                <div className="w-full space-y-2.5">
                  <div className="w-12 h-12 rounded-full bg-indigo-600 text-white font-bold text-sm flex items-center justify-center mx-auto">
                    RK
                  </div>
                  <div className="text-sm font-bold text-slate-900">Rupesh Kumar</div>
                  <div className="text-xs text-slate-500">Mobile & Web Developer</div>
                  <div className="bg-white border border-slate-200 rounded-lg p-2.5 text-xs text-slate-600 flex items-center justify-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-blue-600" />
                    <span>Workspace: MyApp</span>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Bottom Navigation */}
            <div className="h-13 bg-white border-t border-slate-200 grid grid-cols-4 shrink-0">
              {[
                { id: 'home', label: 'Home', icon: Home },
                { id: 'projects', label: 'Projects', icon: FolderOpen },
                { id: 'build', label: 'Build', icon: Rocket },
                { id: 'profile', label: 'Profile', icon: User },
              ].map((nav) => {
                const Icon = nav.icon;
                const active = mobileTab === nav.id;
                return (
                  <button
                    key={nav.id}
                    type="button"
                    onClick={() => setMobileTab(nav.id as typeof mobileTab)}
                    className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium cursor-pointer ${
                      active ? 'text-blue-600' : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{nav.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
