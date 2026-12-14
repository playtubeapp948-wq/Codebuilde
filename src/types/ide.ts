export type FileLanguage = 'html' | 'dart' | 'yaml' | 'markdown' | 'css' | 'javascript';

export interface ProjectFile {
  id: string;
  name: string;
  path: string;
  folder: string;
  language: FileLanguage;
  content: string;
  isDefault?: boolean;
}

export type EditorMode = 'html' | 'flutter';

export type PreviewDevice = 'mobile' | 'desktop';

export type BuildFormat = 'APK' | 'AAB';

export type BuildType = 'debug' | 'release';

export type BuildStage = 'idle' | 'building' | 'success' | 'error';

export type BottomTab = 'terminal' | 'logs' | 'problems' | 'output';

export type ModalKind =
  | null
  | 'export-html'
  | 'templates'
  | 'new-project'
  | 'open-project'
  | 'docs'
  | 'deploy'
  | 'settings'
  | 'premium';

export interface SavedProject {
  id: string;
  name: string;
  mode: EditorMode;
  updatedAt: string;
  files: ProjectFile[];
}

export interface TerminalEntry {
  id: string;
  type: 'command' | 'info' | 'success' | 'warning' | 'error';
  text: string;
}
