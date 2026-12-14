import { EditorMode, ProjectFile, SavedProject } from '../types/ide';

export const DEFAULT_HTML_CODE = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>CodeBuilder Mobile App</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: system-ui, -apple-system, sans-serif; }
    body { background: #f8fafc; color: #0f172a; min-height: 100vh; display: flex; flex-direction: column; }
    header { background: #2563eb; color: #fff; padding: 14px 16px; display: flex; align-items: center; justify-content: space-between; }
    header h1 { font-size: 16px; font-weight: 700; }
    main { flex: 1; padding: 28px 20px; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 14px; }
    .code-badge { font-size: 32px; font-weight: 800; color: #3b82f6; letter-spacing: -1px; }
    h2 { font-size: 20px; font-weight: 700; color: #0f172a; }
    p { font-size: 13px; color: #475569; line-height: 1.5; max-width: 240px; }
    .cta { background: #2563eb; color: #fff; border: none; border-radius: 10px; padding: 11px 22px; font-size: 13px; font-weight: 600; cursor: pointer; }
    .cta:hover { background: #1d4ed8; }
    .stack { display: flex; gap: 10px; margin-top: 12px; }
    .stack span { background: #fff; border: 1px solid #e2e8f0; border-radius: 8px; padding: 6px 10px; font-size: 11px; font-weight: 600; color: #334155; }
    nav { background: #fff; border-top: 1px solid #e2e8f0; display: grid; grid-template-columns: repeat(4, 1fr); padding: 10px 4px; font-size: 11px; color: #64748b; text-align: center; }
    nav .active { color: #2563eb; font-weight: 600; }
  </style>
</head>
<body>
  <header>
    <span>☰</span>
    <h1>CodeBuilder</h1>
    <span>★</span>
  </header>
  <main>
    <div class="code-badge">&lt;/&gt;</div>
    <h2>Welcome to CodeBuilder</h2>
    <p>Code, Build and Share Your App with the Power of Cloud</p>
    <button class="cta" onclick="this.textContent='Project Ready ✓'">Get Started →</button>
    <div class="stack">
      <span>HTML5</span>
      <span>Flutter</span>
      <span>JS</span>
    </div>
  </main>
  <nav>
    <div class="active">Home</div>
    <div>Projects</div>
    <div>Build</div>
    <div>Profile</div>
  </nav>
</body>
</html>`;

export const DEFAULT_DART_MAIN = `import 'package:flutter/material.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'CodeBuilder App',
      theme: ThemeData(
        primarySwatch: Colors.blue,
      ),
      home: const HomeScreen(),
    );
  }
}`;

export const DEFAULT_HOME_SCREEN = `import 'package:flutter/material.dart';
import '../widgets/app_drawer.dart';

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  int _selectedIndex = 0;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('CodeBuilder'),
        backgroundColor: const Color(0xFF2563EB),
      ),
      drawer: const AppDrawer(),
      body: Center(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              const Text('</>', style: TextStyle(fontSize: 38, color: Color(0xFF3B82F6), fontWeight: FontWeight.w700)),
              const SizedBox(height: 16),
              const Text('Welcome to CodeBuilder', style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
              const SizedBox(height: 8),
              const Text('Code, Build and Share Your App with the Power of Cloud', textAlign: TextAlign.center),
              const SizedBox(height: 20),
              ElevatedButton(
                onPressed: () {},
                child: const Text('Get Started'),
              ),
            ],
          ),
        ),
      ),
      bottomNavigationBar: BottomNavigationBar(
        currentIndex: _selectedIndex,
        onTap: (index) => setState(() => _selectedIndex = index),
        items: const [
          BottomNavigationBarItem(icon: Icon(Icons.home), label: 'Home'),
          BottomNavigationBarItem(icon: Icon(Icons.folder), label: 'Projects'),
          BottomNavigationBarItem(icon: Icon(Icons.rocket_launch), label: 'Build'),
          BottomNavigationBarItem(icon: Icon(Icons.person), label: 'Profile'),
        ],
      ),
    );
  }
}`;

export const DEFAULT_APP_DRAWER = `import 'package:flutter/material.dart';

class AppDrawer extends StatelessWidget {
  const AppDrawer({super.key});

  @override
  Widget build(BuildContext context) {
    return Drawer(
      child: ListView(
        padding: EdgeInsets.zero,
        children: const [
          DrawerHeader(
            decoration: BoxDecoration(color: Color(0xFF2563EB)),
            child: Text('CodeBuilder Workspace', style: TextStyle(color: Colors.white, fontSize: 18)),
          ),
          ListTile(leading: Icon(Icons.code), title: Text('Editor')),
          ListTile(leading: Icon(Icons.build), title: Text('Cloud Build')),
          ListTile(leading: Icon(Icons.settings), title: Text('Settings')),
        ],
      ),
    );
  }
}`;

export const DEFAULT_PUBSPEC = `name: myapp
description: A CodeBuilder mobile and web starter application.
publish_to: 'none'
version: 1.0.0+1

environment:
  sdk: '>=3.4.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter
  cupertino_icons: ^1.0.8

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^4.0.0

flutter:
  uses-material-design: true`;

export const DEFAULT_README = `# MyApp

Built with **CodeBuilder Online Editor**.

## Included Targets
- **HTML5 Live Preview**: Edit \`web/index.html\` and view real-time changes in the Live Preview frame.
- **Flutter Mobile Preview**: Edit \`lib/main.dart\` and \`lib/screens/home_screen.dart\` and compile debug or release APK/AAB packages.

## Quick Commands
- \`flutter build apk\` — Compiles an Android APK package.
- \`flutter build aab\` — Compiles an Android App Bundle.
- \`html export\` — Generates a standalone single-file HTML bundle.`;

export const DEFAULT_LOGIN_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>CodeBuilder — Sign In</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: system-ui, -apple-system, sans-serif; }
    body { background: #0b101b; color: #f8fafc; min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 20px; }
    .card { width: 100%; max-width: 340px; background: #0f1624; border: 1px solid #1e293b; border-radius: 16px; padding: 24px; }
    h1 { font-size: 20px; font-weight: 700; margin-bottom: 6px; }
    p { font-size: 13px; color: #94a3b8; margin-bottom: 18px; }
    label { display: block; font-size: 12px; color: #cbd5e1; margin-bottom: 6px; font-weight: 500; }
    input { width: 100%; padding: 10px 12px; border-radius: 8px; border: 1px solid #1e293b; background: #0b101b; color: #fff; font-size: 13px; margin-bottom: 14px; outline: none; }
    input:focus { border-color: #3b82f6; }
    button { width: 100%; padding: 11px; border: none; border-radius: 8px; background: #2563eb; color: #fff; font-size: 13px; font-weight: 600; cursor: pointer; }
    button:hover { background: #1d4ed8; }
    .status { margin-top: 12px; font-size: 12px; color: #4ade80; text-align: center; min-height: 16px; }
  </style>
</head>
<body>
  <form class="card" onsubmit="event.preventDefault(); document.getElementById('msg').textContent = 'Signed in successfully!';">
    <h1>Sign in</h1>
    <p>Enter your credentials to open your workspace.</p>
    <label for="email">Email</label>
    <input id="email" type="email" placeholder="developer@example.com" required />
    <label for="pass">Password</label>
    <input id="pass" type="password" placeholder="••••••••" required />
    <button type="submit">Sign In</button>
    <div id="msg" class="status"></div>
  </form>
</body>
</html>`;

export const INITIAL_PROJECT_FILES: ProjectFile[] = [
  {
    id: 'file-index-html',
    name: 'index.html',
    path: 'web/index.html',
    folder: 'web',
    language: 'html',
    content: DEFAULT_HTML_CODE,
    isDefault: true,
  },
  {
    id: 'file-login-html',
    name: 'login.html',
    path: 'web/login.html',
    folder: 'web',
    language: 'html',
    content: DEFAULT_LOGIN_HTML,
    isDefault: true,
  },
  {
    id: 'file-main-dart',
    name: 'main.dart',
    path: 'lib/main.dart',
    folder: 'lib',
    language: 'dart',
    content: DEFAULT_DART_MAIN,
    isDefault: true,
  },
  {
    id: 'file-home-screen',
    name: 'home_screen.dart',
    path: 'lib/screens/home_screen.dart',
    folder: 'lib/screens',
    language: 'dart',
    content: DEFAULT_HOME_SCREEN,
    isDefault: true,
  },
  {
    id: 'file-app-drawer',
    name: 'app_drawer.dart',
    path: 'lib/widgets/app_drawer.dart',
    folder: 'lib/widgets',
    language: 'dart',
    content: DEFAULT_APP_DRAWER,
    isDefault: true,
  },
  {
    id: 'file-pubspec',
    name: 'pubspec.yaml',
    path: 'pubspec.yaml',
    folder: '',
    language: 'yaml',
    content: DEFAULT_PUBSPEC,
    isDefault: true,
  },
  {
    id: 'file-readme',
    name: 'README.md',
    path: 'README.md',
    folder: '',
    language: 'markdown',
    content: DEFAULT_README,
    isDefault: true,
  },
];

export interface StarterTemplate {
  id: string;
  name: string;
  category: string;
  description: string;
  mode: EditorMode;
  files: ProjectFile[];
}

export const STARTER_TEMPLATES: StarterTemplate[] = [
  {
    id: 'tpl-codebuilder-html',
    name: 'CodeBuilder Landing App (HTML5)',
    category: 'HTML5 / Mobile Web',
    description: 'Responsive mobile-first HTML5 welcome screen with navigation bar and interactive CTA.',
    mode: 'html',
    files: INITIAL_PROJECT_FILES,
  },
  {
    id: 'tpl-flutter-starter',
    name: 'Flutter Cloud Starter (Dart)',
    category: 'Android / Flutter',
    description: 'Multi-screen Flutter starter with MaterialApp, HomeScreen, drawer, and bottom tabs.',
    mode: 'flutter',
    files: INITIAL_PROJECT_FILES,
  },
  {
    id: 'tpl-portfolio-html',
    name: 'Developer Portfolio Card (HTML5)',
    category: 'HTML5 / Portfolio',
    description: 'Clean dark-surface developer profile page written in pure semantic HTML and CSS.',
    mode: 'html',
    files: [
      {
        id: 'file-index-html',
        name: 'index.html',
        path: 'web/index.html',
        folder: 'web',
        language: 'html',
        content: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Rupesh Kumar — App Developer</title>
  <style>
    body { margin: 0; font-family: system-ui, sans-serif; background: #0f172a; color: #f8fafc; padding: 24px; }
    .card { max-width: 340px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 20px; }
    h1 { font-size: 20px; margin: 0 0 6px; }
    p { font-size: 13px; color: #94a3b8; line-height: 1.5; margin: 0 0 16px; }
    .list { display: grid; gap: 10px; }
    .item { background: #0f172a; border: 1px solid #334155; border-radius: 10px; padding: 12px; font-size: 13px; }
    .item strong { display: block; margin-bottom: 4px; color: #60a5fa; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Rupesh Kumar</h1>
    <p>Mobile & Web Engineer building fast cross-platform tools with HTML5 and Flutter.</p>
    <div class="list">
      <div class="item"><strong>CodeBuilder Studio</strong>Browser IDE with live device preview</div>
      <div class="item"><strong>Cloud APK Runner</strong>One-click debug and release builds</div>
      <div class="item"><strong>UI Kit Tokens</strong>Consistent dark workspace themes</div>
    </div>
  </div>
</body>
</html>`,
        isDefault: true,
      },
      ...INITIAL_PROJECT_FILES.slice(1),
    ],
  },
];

export const INITIAL_SAVED_PROJECTS: SavedProject[] = [
  {
    id: 'proj-myapp',
    name: 'MyApp',
    mode: 'html',
    updatedAt: 'Today, 06:15 AM',
    files: INITIAL_PROJECT_FILES,
  },
];

/**
 * Generates a self-contained single-file HTML5 document representing the full
 * CodeBuilder Online Code Editor interface so users can view, copy, or download
 * the pure HTML implementation directly.
 */
export function generateStandaloneAppHtml(activeHtmlContent: string): string {
  const escapedSnippet = activeHtmlContent
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>CodeBuilder — Online Code Editor</title>
  <style>
    :root {
      --bg: #0b101b;
      --panel: #111827;
      --surface: #172033;
      --border: #1e293b;
      --text: #e2e8f0;
      --muted: #94a3b8;
      --accent: #3b82f6;
      --green: #16a34a;
      --purple: #7c3aed;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: "Plus Jakarta Sans", system-ui, sans-serif; background: var(--bg); color: var(--text); height: 100vh; display: flex; flex-direction: column; overflow: hidden; }
    header { height: 56px; border-bottom: 1px solid var(--border); background: var(--panel); display: flex; align-items: center; justify-content: space-between; padding: 0 20px; }
    .brand { font-weight: 700; font-size: 17px; display: flex; align-items: center; gap: 10px; }
    nav { display: flex; gap: 20px; font-size: 13px; color: var(--muted); }
    nav a { color: inherit; text-decoration: none; }
    nav a:hover { color: #fff; }
    .btn { background: var(--accent); color: #fff; border: none; border-radius: 8px; padding: 8px 14px; font-size: 12px; font-weight: 600; cursor: pointer; }
    .workspace { flex: 1; display: grid; grid-template-columns: 220px 1fr 340px 260px; min-height: 0; }
    aside, section { border-right: 1px solid var(--border); background: var(--panel); display: flex; flex-direction: column; min-height: 0; }
    .panel-title { padding: 12px 14px; font-size: 12px; font-weight: 600; color: var(--muted); border-bottom: 1px solid var(--border); }
    .file-list { padding: 10px; display: flex; flex-direction: column; gap: 4px; font-size: 13px; }
    .file-item { padding: 7px 10px; border-radius: 6px; color: var(--muted); cursor: pointer; }
    .file-item.active { background: #1e293b; color: #fff; }
    .editor-wrap { display: flex; flex-direction: column; background: #0d1322; min-height: 0; }
    textarea { flex: 1; width: 100%; background: #0d1322; color: #e2e8f0; border: none; padding: 16px; font-family: "JetBrains Mono", monospace; font-size: 13px; line-height: 1.6; resize: none; outline: none; }
    .terminal { height: 150px; border-top: 1px solid var(--border); background: #090e18; padding: 12px 14px; font-family: monospace; font-size: 12px; color: #4ade80; overflow-y: auto; }
    .preview-pane { background: var(--bg); padding: 14px; display: flex; flex-direction: column; align-items: center; }
    .phone { width: 100%; max-width: 290px; flex: 1; border: 4px solid #1e293b; border-radius: 28px; overflow: hidden; background: #fff; }
    iframe { width: 100%; height: 100%; border: none; }
    .right-panel { border-right: none; padding: 14px; gap: 14px; }
    .action-btn { width: 100%; padding: 10px; border-radius: 8px; border: none; color: #fff; font-weight: 600; cursor: pointer; font-size: 13px; }
    .btn-apk { background: var(--green); }
    .btn-aab { background: var(--purple); }
    footer { height: 28px; border-top: 1px solid var(--border); background: var(--panel); padding: 0 16px; display: flex; align-items: center; justify-content: space-between; font-size: 11px; color: var(--muted); }
  </style>
</head>
<body>
  <header>
    <div class="brand">CodeBuilder</div>
    <nav>
      <a href="#projects">Projects</a>
      <a href="#templates">Templates</a>
      <a href="#build">Build</a>
      <a href="#docs">Docs</a>
    </nav>
    <button class="btn" onclick="runHtml()">Run Preview</button>
  </header>

  <main class="workspace">
    <aside>
      <div class="panel-title">Project Explorer</div>
      <div class="file-list">
        <div class="file-item active">web/index.html</div>
        <div class="file-item">lib/main.dart</div>
        <div class="file-item">pubspec.yaml</div>
        <div class="file-item">README.md</div>
      </div>
    </aside>

    <section class="editor-wrap">
      <div class="panel-title">web/index.html</div>
      <textarea id="htmlCode" oninput="runHtml()">${escapedSnippet}</textarea>
      <div class="terminal" id="term">$ html preview ready — editing web/index.html</div>
    </section>

    <section class="preview-pane">
      <div class="panel-title" style="width:100%;margin-bottom:12px;">Live Preview</div>
      <div class="phone">
        <iframe id="previewFrame" title="Live HTML Preview"></iframe>
      </div>
    </section>

    <aside class="right-panel">
      <div class="panel-title" style="padding:0 0 10px;">Build Options</div>
      <button class="action-btn btn-apk" onclick="logBuild('APK')">Build APK</button>
      <button class="action-btn btn-aab" onclick="logBuild('AAB')">Build AAB</button>
    </aside>
  </main>

  <footer>
    <span>Ready · HTML5 Workspace</span>
    <span>Spaces: 2 · UTF-8 · LF</span>
  </footer>

  <script>
    function runHtml() {
      var code = document.getElementById('htmlCode').value;
      document.getElementById('previewFrame').srcdoc = code;
    }
    function logBuild(type) {
      var term = document.getElementById('term');
      term.innerHTML += '<br/>$ building ' + type + ' package...<br/>✓ Built release artifact successfully';
    }
    runHtml();
  </script>
</body>
</html>`;
}
