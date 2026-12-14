import React from 'react';
import {
  FolderKanban,
  LayoutGrid,
  Rocket,
  CloudUpload,
  Settings,
  Crown,
} from 'lucide-react';
import { ModalKind } from '../types/ide';

interface ActivityRailProps {
  activeRail: string;
  onSelectRail: (id: string) => void;
  onOpenModal: (modal: ModalKind) => void;
  onTriggerBuild: () => void;
}

export const ActivityRail: React.FC<ActivityRailProps> = ({
  activeRail,
  onSelectRail,
  onOpenModal,
  onTriggerBuild,
}) => {
  const items = [
    { id: 'projects', label: 'Projects', icon: FolderKanban, action: () => onOpenModal('open-project') },
    { id: 'templates', label: 'Templates', icon: LayoutGrid, action: () => onOpenModal('templates') },
    { id: 'build', label: 'Build', icon: Rocket, action: onTriggerBuild },
    { id: 'deploy', label: 'Deploy', icon: CloudUpload, action: () => onOpenModal('deploy') },
    { id: 'settings', label: 'Settings', icon: Settings, action: () => onOpenModal('settings') },
  ];

  return (
    <aside
      aria-label="Workspace tools"
      className="hidden md:flex w-16 lg:w-20 border-r border-slate-800/90 bg-[#0d1422] flex-col items-center justify-between py-3 shrink-0"
    >
      <div className="flex flex-col items-center gap-2 w-full px-1.5">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeRail === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectRail(item.id);
                item.action();
              }}
              className={`w-full py-2.5 px-1 rounded-lg flex flex-col items-center justify-center gap-1 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                isActive
                  ? 'bg-slate-800/90 text-white'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
              }`}
            >
              <Icon className={`w-4.5 h-4.5 ${isActive ? 'text-blue-400' : ''}`} />
              <span className="text-[11px] font-medium whitespace-nowrap">{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="w-full px-1.5">
        <button
          type="button"
          onClick={() => onOpenModal('premium')}
          className="w-full py-2.5 px-1 rounded-lg border border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 flex flex-col items-center justify-center gap-1 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        >
          <Crown className="w-4 h-4 text-amber-400" />
          <span className="text-[11px] font-semibold whitespace-nowrap">Pro</span>
        </button>
      </div>
    </aside>
  );
};
