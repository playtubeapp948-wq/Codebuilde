import React from 'react';
import { Code2, FileCode2, LogIn, LogOut } from 'lucide-react';
import { User } from '../firebase';
import { ModalKind } from '../types/ide';

interface TopNavProps {
  activeSection: string;
  user: User | null;
  onSelectSection: (section: string) => void;
  onOpenModal: (modal: ModalKind) => void;
  onTriggerBuild: () => void;
  onOpenLogin: () => void;
  onSignOut: () => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'templates', label: 'Templates' },
  { id: 'build', label: 'Build' },
  { id: 'docs', label: 'Docs' },
];

export const TopNav: React.FC<TopNavProps> = ({
  activeSection,
  user,
  onSelectSection,
  onOpenModal,
  onTriggerBuild,
  onOpenLogin,
  onSignOut,
}) => {
  const handleNavClick = (id: string) => {
    onSelectSection(id);
    if (id === 'projects') onOpenModal('open-project');
    if (id === 'templates') onOpenModal('templates');
    if (id === 'build') onTriggerBuild();
    if (id === 'docs') onOpenModal('docs');
  };

  const displayName =
    user?.displayName || user?.email?.split('@')[0] || 'Developer';
  const initials = displayName
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="h-14 border-b border-slate-800/90 bg-[#0f1624] px-4 lg:px-6 flex items-center justify-between gap-8 shrink-0">
      {/* Zone 1: Single-line Brand Wordmark */}
      <button
        type="button"
        onClick={() => onSelectSection('home')}
        className="flex items-center gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-md whitespace-nowrap shrink-0 cursor-pointer"
      >
        <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 via-indigo-500 to-cyan-400 flex items-center justify-center shadow-sm">
          <Code2 className="w-4.5 h-4.5 text-white" />
        </span>
        <span className="text-lg font-bold tracking-tight text-slate-100 whitespace-nowrap shrink-0">
          CodeBuilder
        </span>
      </button>

      {/* Zone 2: Single-line Navigation Links */}
      <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className={`text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 pb-0.5 border-b-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-xs ${
                isActive
                  ? 'text-white border-blue-500'
                  : 'text-slate-400 border-transparent hover:text-slate-100 hover:border-slate-700'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Zone 3: Primary Action + Account */}
      <div className="flex items-center gap-2.5 shrink-0">
        <button
          type="button"
          onClick={() => onOpenModal('export-html')}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          <FileCode2 className="w-3.5 h-3.5" />
          <span>HTML Code</span>
        </button>

        {user ? (
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onOpenModal('settings')}
              title={user.email || 'Account Settings'}
              className="hidden sm:inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-slate-800 bg-[#141d2f] hover:bg-slate-800/80 text-slate-200 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={displayName}
                  referrerPolicy="no-referrer"
                  className="w-6 h-6 rounded-full object-cover shrink-0"
                />
              ) : (
                <span className="w-6 h-6 rounded-full bg-indigo-600 text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                  {initials}
                </span>
              )}
              <span className="max-w-[120px] truncate">{displayName}</span>
            </button>

            <button
              type="button"
              onClick={onSignOut}
              title="Sign Out"
              aria-label="Sign Out"
              className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg border border-slate-800 bg-[#141d2f] hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">Sign Out</span>
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={onOpenLogin}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-700 bg-[#141d2f] hover:bg-slate-800 text-slate-100 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <LogIn className="w-3.5 h-3.5 text-blue-400" />
            <span>Sign In</span>
          </button>
        )}
      </div>
    </header>
  );
};
