import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Code2,
  Eye,
  FolderOpen,
  Loader2,
  Rocket,
  Terminal as TerminalIcon,
} from 'lucide-react';
import { TopNav } from './components/TopNav';
import { ActivityRail } from './components/ActivityRail';
import { FileExplorer } from './components/FileExplorer';
import { CodeEditorPane } from './components/CodeEditorPane';
import { TerminalPanel } from './components/TerminalPanel';
import { LivePreviewPane } from './components/LivePreviewPane';
import { BuildSidebar } from './components/BuildSidebar';
import { ActionModal } from './components/ActionModal';
import { LoginPage } from './components/LoginPage';
import { OfflineIndicator } from './components/OfflineIndicator';
import { auth, onAuthStateChanged, signOut, User } from './firebase';
import {
  INITIAL_PROJECT_FILES,
  INITIAL_SAVED_PROJECTS,
  StarterTemplate,
  generateStandaloneAppHtml,
} from './data/projectFiles';
import {
  BottomTab,
  BuildFormat,
  BuildStage,
  BuildType,
  EditorMode,
  FileLanguage,
  ModalKind,
  PreviewDevice,
  ProjectFile,
  SavedProject,
  TerminalEntry,
} from './types/ide';

const STORAGE_KEY = 'codebuilder_workspace_v1';

type MobileWorkspaceTab = 'files' | 'code' | 'preview' | 'console' | 'build';

interface StoredWorkspace {
  projects: SavedProject[];
  currentProjectId: string;
}

function loadInitialWorkspace(): StoredWorkspace {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as StoredWorkspace;
      if (parsed?.projects?.length > 0 && parsed.currentProjectId) {
        return parsed;
      }
    }
  } catch {
    // Ignore invalid storage data
  }
  return {
    projects: INITIAL_SAVED_PROJECTS,
    currentProjectId: INITIAL_SAVED_PROJECTS[0].id,
  };
}

export default function App() {
  const initialWorkspace = useMemo(() => loadInitialWorkspace(), []);

  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [showLoginPage, setShowLoginPage] = useState<boolean>(true);
  const [mobileTab, setMobileTab] = useState<MobileWorkspaceTab>('code');

  const [projects, setProjects] = useState<SavedProject[]>(initialWorkspace.projects);
  const [currentProjectId, setCurrentProjectId] = useState<string>(
    initialWorkspace.currentProjectId
  );

  const currentProject = useMemo(
    () => projects.find((p) => p.id === currentProjectId) || projects[0],
    [projects, currentProjectId]
  );

  const [editorMode, setEditorMode] = useState<EditorMode>(currentProject.mode || 'html');
  const [activeFileId, setActiveFileId] = useState<string>(
    currentProject.files[0]?.id || 'file-index-html'
  );
  const [openTabIds, setOpenTabIds] = useState<string[]>(() =>
    currentProject.files.slice(0, 4).map((f) => f.id)
  );

  const [activeNavSection, setActiveNavSection] = useState<string>('home');
  const [activeRail, setActiveRail] = useState<string>('projects');
  const [isExplorerOpen, setIsExplorerOpen] = useState<boolean>(true);
  const [isEditorMaximized, setIsEditorMaximized] = useState<boolean>(false);
  const [previewDevice, setPreviewDevice] = useState<PreviewDevice>('mobile');
  const [isLandscape, setIsLandscape] = useState<boolean>(false);
  const [previewRevision, setPreviewRevision] = useState<number>(1);
  const [cursorPos, setCursorPos] = useState<{ line: number; col: number }>({
    line: 1,
    col: 1,
  });

  const [bottomTab, setBottomTab] = useState<BottomTab>('terminal');
  const [terminalEntries, setTerminalEntries] = useState<TerminalEntry[]>([
    { id: 't1', type: 'command', text: '$ html preview --watch web/index.html' },
    { id: 't2', type: 'success', text: '✓ Live HTML5 preview synced with web/index.html' },
    { id: 't3', type: 'info', text: 'Type "help" for available commands.' },
  ]);
  const [buildLogs, setBuildLogs] = useState<string[]>([
    '[06:15:40] Workspace initialized (MyApp)',
    '[06:15:41] HTML5 live preview server ready',
  ]);
  const [outputLogs, setOutputLogs] = useState<string[]>([
    'CodeBuilder IDE ready. Edit web/index.html, web/login.html, or lib/main.dart.',
  ]);

  const [buildFormat, setBuildFormat] = useState<BuildFormat>('APK');
  const [buildType, setBuildType] = useState<BuildType>('debug');
  const [buildStage, setBuildStage] = useState<BuildStage>('success');
  const [buildProgress, setBuildProgress] = useState<number>(100);
  const [lastArtifactName, setLastArtifactName] = useState<string>('app-debug.apk');

  const [activeModal, setActiveModal] = useState<ModalKind>(null);
  const [toast, setToast] = useState<string | null>(null);
  const buildTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        setShowLoginPage(false);
      }
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ projects, currentProjectId })
      );
    } catch {
      // Ignore quota errors
    }
  }, [projects, currentProjectId]);

  useEffect(() => {
    return () => {
      if (buildTimerRef.current) window.clearInterval(buildTimerRef.current);
    };
  }, []);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2400);
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setShowLoginPage(true);
      showToast('Signed out.');
    } catch {
      showToast('Could not sign out. Please try again.');
    }
  };

  const activeFile = useMemo(
    () =>
      currentProject.files.find((f) => f.id === activeFileId) ||
      currentProject.files[0],
    [currentProject.files, activeFileId]
  );

  const activeHtmlPreviewCode = useMemo(() => {
    if (activeFile?.language === 'html') {
      return activeFile.content;
    }
    const fallbackHtml = currentProject.files.find((f) => f.language === 'html');
    return fallbackHtml?.content || '';
  }, [activeFile, currentProject.files]);

  const problems = useMemo(() => {
    const found: string[] = [];
    currentProject.files
      .filter((f) => f.language === 'html')
      .forEach((f) => {
        if (!f.content.includes('</html>')) {
          found.push(`${f.path}: Missing closing </html> tag.`);
        }
        if (!f.content.includes('</body>')) {
          found.push(`${f.path}: Missing closing </body> tag.`);
        }
      });

    const dartMain = currentProject.files.find((f) => f.name === 'main.dart');
    if (dartMain) {
      const openBraces = (dartMain.content.match(/\{/g) || []).length;
      const closeBraces = (dartMain.content.match(/\}/g) || []).length;
      if (openBraces !== closeBraces) {
        found.push(
          `${dartMain.path}: Unbalanced curly braces (${openBraces} open, ${closeBraces} close).`
        );
      }
    }
    return found;
  }, [currentProject.files]);

  const updateProjectFiles = (updater: (files: ProjectFile[]) => ProjectFile[]) => {
    setProjects((prev) =>
      prev.map((proj) =>
        proj.id === currentProject.id
          ? {
              ...proj,
              updatedAt: 'Just now',
              files: updater(proj.files),
            }
          : proj
      )
    );
  };

  const handleSelectFile = (fileId: string) => {
    setActiveFileId(fileId);
    setOpenTabIds((prev) => (prev.includes(fileId) ? prev : [...prev, fileId]));
    const selected = currentProject.files.find((f) => f.id === fileId);
    if (selected?.language === 'html') {
      setEditorMode('html');
    } else if (selected?.language === 'dart') {
      setEditorMode('flutter');
    }
    setMobileTab('code');
  };

  const handleCloseTab = (fileId: string) => {
    setOpenTabIds((prev) => {
      const next = prev.filter((id) => id !== fileId);
      if (activeFileId === fileId && next.length > 0) {
        setActiveFileId(next[0]);
      }
      return next;
    });
  };

  const handleCreateFile = (
    name: string,
    folder: string,
    language: FileLanguage
  ) => {
    const path = folder ? `${folder}/${name}` : name;
    const starterContent =
      language === 'html'
        ? `<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8" />\n  <title>${name}</title>\n</head>\n<body>\n  <h1>${name}</h1>\n</body>\n</html>`
        : language === 'dart'
        ? `import 'package:flutter/material.dart';\n\nclass CustomWidget extends StatelessWidget {\n  const CustomWidget({super.key});\n\n  @override\n  Widget build(BuildContext context) => const SizedBox();\n}`
        : `// ${name}\n`;

    const newFile: ProjectFile = {
      id: `file-${Date.now()}`,
      name,
      path,
      folder,
      language,
      content: starterContent,
    };

    updateProjectFiles((files) => [...files, newFile]);
    setActiveFileId(newFile.id);
    setOpenTabIds((prev) => [...prev, newFile.id]);
    setMobileTab('code');
    showToast(`Created ${path}`);
  };

  const handleDeleteFile = (fileId: string) => {
    updateProjectFiles((files) => files.filter((f) => f.id !== fileId));
    handleCloseTab(fileId);
    showToast('File removed.');
  };

  const handleChangeContent = (fileId: string, content: string) => {
    updateProjectFiles((files) =>
      files.map((f) => (f.id === fileId ? { ...f, content } : f))
    );
  };

  const handleChangeMode = (mode: EditorMode) => {
    setEditorMode(mode);
    if (mode === 'html') {
      const target = currentProject.files.find((f) => f.language === 'html');
      if (target) {
        setActiveFileId(target.id);
        setOpenTabIds((prev) => (prev.includes(target.id) ? prev : [...prev, target.id]));
      }
    } else {
      const target = currentProject.files.find((f) => f.name === 'main.dart');
      if (target) {
        setActiveFileId(target.id);
        setOpenTabIds((prev) => (prev.includes(target.id) ? prev : [...prev, target.id]));
      }
    }
  };

  const handleFormatCode = () => {
    const cleaned = activeFile.content
      .split('\n')
      .map((line) => line.replace(/\s+$/, ''))
      .join('\n')
      .trimEnd();
    handleChangeContent(activeFile.id, cleaned);
    showToast(`Formatted ${activeFile.name}`);
  };

  const handleRunPreview = () => {
    setPreviewRevision((r) => r + 1);
    setOutputLogs((prev) => [
      ...prev,
      `[${new Date().toLocaleTimeString()}] Preview refreshed (${editorMode.toUpperCase()} mode)`,
    ]);
    setMobileTab('preview');
    showToast('Live preview updated.');
  };

  const handleStartBuild = (format: BuildFormat) => {
    if (buildTimerRef.current) window.clearInterval(buildTimerRef.current);

    setBuildFormat(format);
    setBuildStage('building');
    setBuildProgress(12);
    const artifact =
      format === 'APK' ? `app-${buildType}.apk` : `app-${buildType}.aab`;

    const cmd =
      format === 'APK'
        ? `flutter build apk --${buildType}`
        : `flutter build appbundle --${buildType}`;
    setTerminalEntries((prev) => [
      ...prev,
      { id: `cmd-${Date.now()}`, type: 'command', text: `$ ${cmd}` },
      {
        id: `info-${Date.now()}`,
        type: 'info',
        text: `Compiling ${format} (${buildType}) target...`,
      },
    ]);
    setBuildLogs((prev) => [
      ...prev,
      `[${new Date().toLocaleTimeString()}] Starting ${format} (${buildType}) build...`,
    ]);

    let progress = 12;
    buildTimerRef.current = window.setInterval(() => {
      progress += 22;
      if (progress >= 100) {
        if (buildTimerRef.current) window.clearInterval(buildTimerRef.current);
        setBuildProgress(100);
        setBuildStage('success');
        setLastArtifactName(artifact);
        setTerminalEntries((prev) => [
          ...prev,
          {
            id: `done-${Date.now()}`,
            type: 'success',
            text: `✓ Built build/app/outputs/${artifact} successfully.`,
          },
        ]);
        setBuildLogs((prev) => [
          ...prev,
          `[${new Date().toLocaleTimeString()}] Build succeeded: ${artifact}`,
        ]);
        showToast(`${artifact} build completed.`);
      } else {
        setBuildProgress(progress);
      }
    }, 320);
  };

  const handleExecuteCommand = (command: string) => {
    const lower = command.toLowerCase();
    const newEntries: TerminalEntry[] = [
      { id: `u-${Date.now()}`, type: 'command', text: `$ ${command}` },
    ];

    if (lower === 'clear') {
      setTerminalEntries([]);
      return;
    } else if (lower === 'help') {
      newEntries.push({
        id: `r-${Date.now()}`,
        type: 'info',
        text: 'Commands: help, ls, flutter build apk, flutter build aab, flutter run, html export, clear',
      });
    } else if (lower === 'ls') {
      newEntries.push({
        id: `r-${Date.now()}`,
        type: 'info',
        text: currentProject.files.map((f) => f.path).join('  '),
      });
    } else if (lower.startsWith('flutter build apk')) {
      setTerminalEntries((prev) => [...prev, ...newEntries]);
      handleStartBuild('APK');
      return;
    } else if (lower.startsWith('flutter build aab')) {
      setTerminalEntries((prev) => [...prev, ...newEntries]);
      handleStartBuild('AAB');
      return;
    } else if (lower === 'flutter run') {
      setEditorMode('flutter');
      handleRunPreview();
      newEntries.push({
        id: `r-${Date.now()}`,
        type: 'success',
        text: '✓ Launched App UI in Live Preview.',
      });
    } else if (lower === 'html export') {
      setActiveModal('export-html');
      newEntries.push({
        id: `r-${Date.now()}`,
        type: 'success',
        text: 'Opened standalone HTML5 export view.',
      });
    } else {
      newEntries.push({
        id: `r-${Date.now()}`,
        type: 'warning',
        text: `Unknown command "${command}". Type "help" to list commands.`,
      });
    }

    setTerminalEntries((prev) => [...prev, ...newEntries]);
  };

  const handleDownloadArtifact = () => {
    const htmlBundle = generateStandaloneAppHtml(activeHtmlPreviewCode);
    const blob = new Blob([htmlBundle], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentProject.name.toLowerCase()}-web-bundle.html`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Downloaded ${a.download} (${lastArtifactName} bundle)`);
  };

  const handleShareLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast('Shareable workspace URL copied to clipboard.');
    } catch {
      showToast('Workspace link ready.');
    }
  };

  const handleApplyTemplate = (template: StarterTemplate) => {
    const clonedFiles = template.files.map((f) => ({ ...f }));
    updateProjectFiles(() => clonedFiles);
    setEditorMode(template.mode);
    setActiveFileId(clonedFiles[0].id);
    setOpenTabIds(clonedFiles.slice(0, 4).map((f) => f.id));
    showToast(`Applied "${template.name}" template.`);
  };

  const handleCreateProject = (name: string, mode: EditorMode) => {
    const newProj: SavedProject = {
      id: `proj-${Date.now()}`,
      name,
      mode,
      updatedAt: 'Just now',
      files: INITIAL_PROJECT_FILES.map((f) => ({ ...f })),
    };
    setProjects((prev) => [newProj, ...prev]);
    setCurrentProjectId(newProj.id);
    setEditorMode(mode);
    const defaultFile =
      mode === 'html'
        ? newProj.files.find((f) => f.language === 'html')
        : newProj.files.find((f) => f.name === 'main.dart');
    if (defaultFile) {
      setActiveFileId(defaultFile.id);
      setOpenTabIds(newProj.files.slice(0, 4).map((f) => f.id));
    }
    showToast(`Created project "${name}"`);
  };

  const handleSelectProject = (projectId: string) => {
    const target = projects.find((p) => p.id === projectId);
    if (!target) return;
    setCurrentProjectId(target.id);
    setEditorMode(target.mode);
    if (target.files[0]) {
      setActiveFileId(target.files[0].id);
      setOpenTabIds(target.files.slice(0, 4).map((f) => f.id));
    }
    showToast(`Opened project "${target.name}"`);
  };

  if (!authReady) {
    return (
      <div className="min-h-screen w-full bg-[#0b101b] text-slate-200 flex items-center justify-center">
        <div className="flex items-center gap-2.5 text-sm font-medium">
          <Loader2 className="w-4 h-4 animate-spin text-blue-500" />
          <span>Loading CodeBuilder...</span>
        </div>
      </div>
    );
  }

  if (!user && showLoginPage) {
    return (
      <>
        <LoginPage
          onSuccess={(msg) => {
            setShowLoginPage(false);
            showToast(msg);
          }}
          onContinueAsGuest={() => {
            setShowLoginPage(false);
            showToast('Opened guest workspace.');
          }}
        />
        <OfflineIndicator />
        {toast && (
          <div
            role="status"
            className="fixed bottom-6 right-5 z-50 px-4 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-medium text-slate-100 shadow-xl"
          >
            {toast}
          </div>
        )}
      </>
    );
  }

  const languageLabel =
    activeFile.language === 'html'
      ? 'HTML5'
      : activeFile.language === 'dart'
      ? 'Dart'
      : activeFile.language.toUpperCase();

  const userDisplayName =
    user?.displayName || user?.email?.split('@')[0] || 'Guest Developer';
  const userSubtitle = user?.email || 'Local Workspace';

  const mobileTabs: {
    id: MobileWorkspaceTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'files', label: 'Files', icon: FolderOpen },
    { id: 'code', label: 'Code', icon: Code2 },
    { id: 'preview', label: 'Preview', icon: Eye },
    { id: 'console', label: 'Console', icon: TerminalIcon },
    { id: 'build', label: 'Build', icon: Rocket },
  ];

  return (
    <div className="h-[100dvh] w-screen overflow-hidden bg-[#0b101b] text-slate-100 flex flex-col">
      <TopNav
        activeSection={activeNavSection}
        user={user}
        onSelectSection={setActiveNavSection}
        onOpenModal={setActiveModal}
        onTriggerBuild={() => {
          setMobileTab('build');
          handleStartBuild(buildFormat);
        }}
        onOpenLogin={() => setShowLoginPage(true)}
        onSignOut={handleSignOut}
      />

      {/* Mobile Touch-First Single-Panel Workspace (< md) */}
      <main className="flex-1 flex flex-col min-h-0 overflow-hidden md:hidden">
        {mobileTab === 'files' && (
          <div className="flex-1 min-h-0 overflow-hidden">
            <FileExplorer
              projectName={currentProject.name}
              files={currentProject.files}
              activeFileId={activeFile.id}
              isOpen={true}
              onClose={() => setMobileTab('code')}
              onSelectFile={handleSelectFile}
              onCreateFile={handleCreateFile}
              onDeleteFile={handleDeleteFile}
            />
          </div>
        )}

        {mobileTab === 'code' && (
          <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
            <CodeEditorPane
              files={currentProject.files}
              openTabIds={openTabIds}
              activeFile={activeFile}
              editorMode={editorMode}
              previewDevice={previewDevice}
              isExplorerOpen={false}
              isEditorMaximized={false}
              onShowExplorer={() => setMobileTab('files')}
              onChangeMode={handleChangeMode}
              onSelectTab={handleSelectFile}
              onCloseTab={handleCloseTab}
              onAddNewTab={() =>
                handleCreateFile(
                  `page-${currentProject.files.length + 1}.html`,
                  'web',
                  'html'
                )
              }
              onChangeContent={handleChangeContent}
              onCursorChange={(line, col) => setCursorPos({ line, col })}
              onRunPreview={handleRunPreview}
              onToggleDevice={() =>
                setPreviewDevice((d) => (d === 'mobile' ? 'desktop' : 'mobile'))
              }
              onRotateDevice={() => setIsLandscape((v) => !v)}
              onFormatCode={handleFormatCode}
              onToggleMaximize={() => setIsEditorMaximized((v) => !v)}
            />
          </div>
        )}

        {mobileTab === 'preview' && (
          <div className="flex-1 min-h-0 overflow-hidden">
            <LivePreviewPane
              editorMode={editorMode}
              htmlCode={activeHtmlPreviewCode}
              previewDevice={previewDevice}
              isLandscape={isLandscape}
              previewRevision={previewRevision}
              userName={userDisplayName}
              userSubtitle={userSubtitle}
              onChangeMode={handleChangeMode}
              onOpenExportHtml={() => setActiveModal('export-html')}
              onTriggerBuild={() => {
                setMobileTab('build');
                handleStartBuild(buildFormat);
              }}
            />
          </div>
        )}

        {mobileTab === 'console' && (
          <div className="flex-1 min-h-0 overflow-hidden">
            <TerminalPanel
              activeTab={bottomTab}
              onSelectTab={setBottomTab}
              entries={terminalEntries}
              buildLogs={buildLogs}
              problems={problems}
              outputLogs={outputLogs}
              onExecuteCommand={handleExecuteCommand}
              onClearTerminal={() => {
                if (bottomTab === 'terminal') setTerminalEntries([]);
                if (bottomTab === 'logs') setBuildLogs([]);
                if (bottomTab === 'output') setOutputLogs([]);
              }}
            />
          </div>
        )}

        {mobileTab === 'build' && (
          <div className="flex-1 min-h-0 overflow-y-auto">
            <BuildSidebar
              buildFormat={buildFormat}
              buildType={buildType}
              buildStage={buildStage}
              buildProgress={buildProgress}
              lastArtifactName={lastArtifactName}
              onChangeFormat={setBuildFormat}
              onChangeBuildType={setBuildType}
              onStartBuild={handleStartBuild}
              onDownloadArtifact={handleDownloadArtifact}
              onShareLink={handleShareLink}
              onOpenModal={setActiveModal}
            />
          </div>
        )}
      </main>

      {/* Mobile Bottom Tab Bar (Thumb Zone) */}
      <nav
        aria-label="Mobile workspace tabs"
        className="md:hidden h-14 pb-safe border-t border-slate-800/90 bg-[#0f1624] grid grid-cols-5 shrink-0"
      >
        {mobileTabs.map((tab) => {
          const Icon = tab.icon;
          const active = mobileTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMobileTab(tab.id)}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium transition-colors cursor-pointer ${
                active
                  ? 'text-blue-400'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className="w-4.5 h-4.5" />
              <span className="whitespace-nowrap">{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Tablet & Desktop Multi-Pane IDE Layout (>= md) */}
      <div className="hidden md:flex flex-1 min-h-0 overflow-hidden">
        <ActivityRail
          activeRail={activeRail}
          onSelectRail={setActiveRail}
          onOpenModal={setActiveModal}
          onTriggerBuild={() => handleStartBuild(buildFormat)}
        />

        {!isEditorMaximized && (
          <FileExplorer
            projectName={currentProject.name}
            files={currentProject.files}
            activeFileId={activeFile.id}
            isOpen={isExplorerOpen}
            onClose={() => setIsExplorerOpen(false)}
            onSelectFile={handleSelectFile}
            onCreateFile={handleCreateFile}
            onDeleteFile={handleDeleteFile}
          />
        )}

        <div className="flex-1 flex flex-col xl:flex-row min-w-0 min-h-0 overflow-y-auto xl:overflow-hidden">
          <div className="flex-1 flex flex-col min-w-0 min-h-[460px] xl:min-h-0">
            <CodeEditorPane
              files={currentProject.files}
              openTabIds={openTabIds}
              activeFile={activeFile}
              editorMode={editorMode}
              previewDevice={previewDevice}
              isExplorerOpen={isExplorerOpen}
              isEditorMaximized={isEditorMaximized}
              onShowExplorer={() => setIsExplorerOpen(true)}
              onChangeMode={handleChangeMode}
              onSelectTab={handleSelectFile}
              onCloseTab={handleCloseTab}
              onAddNewTab={() =>
                handleCreateFile(
                  `page-${currentProject.files.length + 1}.html`,
                  'web',
                  'html'
                )
              }
              onChangeContent={handleChangeContent}
              onCursorChange={(line, col) => setCursorPos({ line, col })}
              onRunPreview={handleRunPreview}
              onToggleDevice={() =>
                setPreviewDevice((d) => (d === 'mobile' ? 'desktop' : 'mobile'))
              }
              onRotateDevice={() => setIsLandscape((v) => !v)}
              onFormatCode={handleFormatCode}
              onToggleMaximize={() => setIsEditorMaximized((v) => !v)}
            />

            {!isEditorMaximized && (
              <TerminalPanel
                activeTab={bottomTab}
                onSelectTab={setBottomTab}
                entries={terminalEntries}
                buildLogs={buildLogs}
                problems={problems}
                outputLogs={outputLogs}
                onExecuteCommand={handleExecuteCommand}
                onClearTerminal={() => {
                  if (bottomTab === 'terminal') setTerminalEntries([]);
                  if (bottomTab === 'logs') setBuildLogs([]);
                  if (bottomTab === 'output') setOutputLogs([]);
                }}
              />
            )}
          </div>

          {!isEditorMaximized && (
            <>
              <LivePreviewPane
                editorMode={editorMode}
                htmlCode={activeHtmlPreviewCode}
                previewDevice={previewDevice}
                isLandscape={isLandscape}
                previewRevision={previewRevision}
                userName={userDisplayName}
                userSubtitle={userSubtitle}
                onChangeMode={handleChangeMode}
                onOpenExportHtml={() => setActiveModal('export-html')}
                onTriggerBuild={() => handleStartBuild(buildFormat)}
              />

              <BuildSidebar
                buildFormat={buildFormat}
                buildType={buildType}
                buildStage={buildStage}
                buildProgress={buildProgress}
                lastArtifactName={lastArtifactName}
                onChangeFormat={setBuildFormat}
                onChangeBuildType={setBuildType}
                onStartBuild={handleStartBuild}
                onDownloadArtifact={handleDownloadArtifact}
                onShareLink={handleShareLink}
                onOpenModal={setActiveModal}
              />
            </>
          )}
        </div>
      </div>

      <footer className="hidden md:flex h-7 border-t border-slate-800/90 bg-[#0f1624] px-4 items-center justify-between text-[11px] text-slate-400 shrink-0">
        <div className="flex items-center gap-3">
          <span className="text-slate-300 font-medium">{currentProject.name}</span>
          <span aria-hidden="true">·</span>
          <span>{activeFile.path}</span>
        </div>
        <div className="flex items-center gap-3 tabular-nums">
          <span>
            Ln {cursorPos.line}, Col {cursorPos.col}
          </span>
          <span aria-hidden="true">·</span>
          <span>Spaces: 2</span>
          <span aria-hidden="true">·</span>
          <span>UTF-8</span>
          <span aria-hidden="true">·</span>
          <span className="text-slate-200 font-medium">{languageLabel}</span>
        </div>
      </footer>

      <ActionModal
        modal={activeModal}
        onClose={() => setActiveModal(null)}
        user={user}
        activeHtmlContent={activeHtmlPreviewCode}
        savedProjects={projects}
        currentProjectId={currentProject.id}
        onApplyTemplate={handleApplyTemplate}
        onCreateProject={handleCreateProject}
        onSelectProject={handleSelectProject}
        onNotify={showToast}
        onOpenLogin={() => setShowLoginPage(true)}
        onSignOut={handleSignOut}
      />

      <OfflineIndicator />

      {toast && (
        <div
          role="status"
          className="fixed bottom-18 md:bottom-10 right-5 z-50 px-4 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-medium text-slate-100 shadow-xl"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
