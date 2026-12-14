import React from 'react';
import {
  CheckCircle2,
  Download,
  FileCode2,
  FolderOpen,
  Layers,
  Loader2,
  Plus,
  Rocket,
  Share2,
  Smartphone,
  UploadCloud,
} from 'lucide-react';
import { BuildFormat, BuildStage, BuildType, ModalKind } from '../types/ide';

interface BuildSidebarProps {
  buildFormat: BuildFormat;
  buildType: BuildType;
  buildStage: BuildStage;
  buildProgress: number;
  lastArtifactName: string;
  onChangeFormat: (format: BuildFormat) => void;
  onChangeBuildType: (type: BuildType) => void;
  onStartBuild: (format: BuildFormat) => void;
  onDownloadArtifact: () => void;
  onShareLink: () => void;
  onOpenModal: (modal: ModalKind) => void;
}

export const BuildSidebar: React.FC<BuildSidebarProps> = ({
  buildFormat,
  buildType,
  buildStage,
  buildProgress,
  lastArtifactName,
  onChangeFormat,
  onChangeBuildType,
  onStartBuild,
  onDownloadArtifact,
  onShareLink,
  onOpenModal,
}) => {
  return (
    <aside
      aria-label="Build and deployment options"
      className="w-full xl:w-68 border-t xl:border-t-0 xl:border-l border-slate-800/90 bg-[#0f1624] flex flex-col shrink-0 overflow-y-auto"
    >
      {/* Build Options Section */}
      <div className="p-4 space-y-3.5 border-b border-slate-800/90">
        <h2 className="text-xs font-semibold text-slate-200 tracking-wide">
          Build Options
        </h2>

        {/* Segmented Format Toggle */}
        <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#0b101b] border border-slate-800 rounded-lg">
          <button
            type="button"
            onClick={() => onChangeFormat('APK')}
            className={`inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              buildFormat === 'APK'
                ? 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>APK</span>
          </button>
          <button
            type="button"
            onClick={() => onChangeFormat('AAB')}
            className={`inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              buildFormat === 'AAB'
                ? 'bg-violet-600/20 text-violet-300 border border-violet-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>AAB</span>
          </button>
        </div>

        {/* Debug / Release Radio */}
        <div className="space-y-2 text-xs">
          <label className="flex items-center gap-2.5 text-slate-200 cursor-pointer">
            <input
              type="radio"
              name="buildType"
              checked={buildType === 'debug'}
              onChange={() => onChangeBuildType('debug')}
              className="accent-blue-500"
            />
            <span>Debug Build</span>
          </label>
          <label className="flex items-center gap-2.5 text-slate-300 cursor-pointer">
            <input
              type="radio"
              name="buildType"
              checked={buildType === 'release'}
              onChange={() => onChangeBuildType('release')}
              className="accent-blue-500"
            />
            <span>Release Build</span>
          </label>
        </div>

        {/* Action Build Buttons */}
        <div className="space-y-2 pt-1">
          <button
            type="button"
            disabled={buildStage === 'building'}
            onClick={() => onStartBuild('APK')}
            className="w-full py-2.5 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
          >
            <Rocket className="w-3.5 h-3.5" />
            <span>Build APK</span>
          </button>

          <button
            type="button"
            disabled={buildStage === 'building'}
            onClick={() => onStartBuild('AAB')}
            className="w-full py-2.5 px-4 rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-60 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Build AAB</span>
          </button>
        </div>
      </div>

      {/* Build Status Section */}
      <div className="p-4 space-y-3 border-b border-slate-800/90">
        <h2 className="text-xs font-semibold text-slate-200 tracking-wide">
          Build Status
        </h2>

        {buildStage === 'building' ? (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-medium text-blue-300">
              <Loader2 className="w-4 h-4 animate-spin shrink-0" />
              <span>Compiling {buildFormat} ({buildType})...</span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 transition-all duration-200"
                style={{ width: `${buildProgress}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-400 tabular-nums">
              {buildProgress}% complete
            </p>
          </div>
        ) : buildStage === 'success' ? (
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Build Successful</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {lastArtifactName} is ready to download.
            </p>
            <div className="space-y-2 pt-0.5">
              <button
                type="button"
                onClick={onDownloadArtifact}
                className="w-full py-2 px-4 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download {buildFormat}</span>
              </button>
              <button
                type="button"
                onClick={onShareLink}
                className="w-full py-2 px-4 rounded-lg bg-[#192338] hover:bg-slate-800 border border-slate-700/80 text-slate-200 text-xs font-medium flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Share Link</span>
              </button>
            </div>
          </div>
        ) : (
          <p className="text-xs text-slate-400">
            Select APK or AAB above to start a cloud build.
          </p>
        )}
      </div>

      {/* Quick Actions Section */}
      <div className="p-4 space-y-2">
        <h2 className="text-xs font-semibold text-slate-200 tracking-wide mb-2">
          Quick Actions
        </h2>

        <button
          type="button"
          onClick={() => onOpenModal('new-project')}
          className="w-full px-2.5 py-2 rounded-md text-xs text-slate-300 hover:text-white hover:bg-slate-800/70 flex items-center gap-2.5 transition-colors text-left cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5 text-blue-400 shrink-0" />
          <span className="whitespace-nowrap">New Project</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenModal('open-project')}
          className="w-full px-2.5 py-2 rounded-md text-xs text-slate-300 hover:text-white hover:bg-slate-800/70 flex items-center gap-2.5 transition-colors text-left cursor-pointer"
        >
          <FolderOpen className="w-3.5 h-3.5 text-sky-400 shrink-0" />
          <span className="whitespace-nowrap">Open Project</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenModal('export-html')}
          className="w-full px-2.5 py-2 rounded-md text-xs text-slate-300 hover:text-white hover:bg-slate-800/70 flex items-center gap-2.5 transition-colors text-left cursor-pointer"
        >
          <FileCode2 className="w-3.5 h-3.5 text-orange-400 shrink-0" />
          <span className="whitespace-nowrap">View / Export HTML</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenModal('deploy')}
          className="w-full px-2.5 py-2 rounded-md text-xs text-slate-300 hover:text-white hover:bg-slate-800/70 flex items-center gap-2.5 transition-colors text-left cursor-pointer"
        >
          <UploadCloud className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span className="whitespace-nowrap">Deploy to Play Store</span>
        </button>
      </div>
    </aside>
  );
};
