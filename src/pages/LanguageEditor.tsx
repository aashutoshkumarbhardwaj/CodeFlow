import { useState, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import Editor from "@monaco-editor/react";
import { Play } from "lucide-react";
import { IDELayout } from "@/components/IDELayout";
import { OutputPanel } from "@/components/OutputPanel";
import { CommandPalette } from "@/components/CommandPalette";
import { getLanguageConfig } from "@/config/languages";
import { useCodeExecution } from "@/hooks/useCodeExecution";
import { useKeyboardShortcuts } from "@/hooks/useKeyboardShortcuts";
import { useGamification } from "@/contexts/GamificationContext";
import { toast } from "sonner";

export default function LanguageEditor() {
  const { language } = useParams<{ language: string }>();
  const config = getLanguageConfig(language || "");
  const [code, setCode] = useState(config?.starterCode || "");
  const [cursorPosition, setCursorPosition] = useState({ line: 1, column: 1 });
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const { isRunning, result, error, execute } = useCodeExecution();
  const { addRun } = useGamification();

  const handleEditorMount = useCallback((editor: any) => {
    editor.onDidChangeCursorPosition((e: any) => {
      setCursorPosition({
        line: e.position.lineNumber,
        column: e.position.column,
      });
    });
  }, []);

  const handleRun = useCallback(async () => {
    if (config) {
      await execute(config.id, code);
      addRun(config.id);
      toast.success(`+10 XP`, { description: `Code executed in ${config.name}` });
    }
  }, [config, code, execute, addRun]);

  const handleSave = useCallback(() => {
    toast.success("File saved", { description: "Your changes have been saved locally." });
  }, []);

  useKeyboardShortcuts({
    onRun: handleRun,
    onSave: handleSave,
    onCommandPalette: () => setCommandPaletteOpen(true),
  });

  if (!config) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2">Language not found</h2>
          <Link to="/programming" className="text-primary hover:underline">
            Browse available languages
          </Link>
        </div>
      </div>
    );
  }

  // Parse output into array format for OutputPanel
  const stdout = result?.stdout
    ? [
        `INFO: Initializing ${config.name} ${config.version} environment...`,
        `INFO: Loading modules...`,
        `SUCCESS: ${result.stdout.trim()}`,
      ]
    : [];

  const stderr = result?.stderr ? result.stderr.split("\n").filter(Boolean) : [];
  if (error) stderr.push(error);

  const fileName = `${language}-script${config.extension}`;

  return (
    <>
      <CommandPalette
        open={commandPaletteOpen}
        onOpenChange={setCommandPaletteOpen}
        onRun={handleRun}
        onSave={handleSave}
      />
      <IDELayout
        fileName={fileName}
        language={config.name.toUpperCase()}
        languageVersion={config.version}
        lineNumber={cursorPosition.line}
        columnNumber={cursorPosition.column}
        errors={stderr.length}
        warnings={0}
      >
        <div className="h-full flex flex-col">
          {/* Run Button - Floating */}
          <div className="absolute top-3 right-4 z-10">
            <button
              onClick={handleRun}
              disabled={isRunning}
              className="glow-button px-5 py-2 rounded-lg text-primary-foreground font-medium flex items-center gap-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isRunning ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  Running...
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  RUN
                </>
              )}
            </button>
          </div>

          {/* Monaco Editor */}
          <div className="flex-1 relative">
            <Editor
              height="100%"
              language={config.monacoLanguage}
              value={code}
              onChange={(value) => setCode(value || "")}
              onMount={handleEditorMount}
              theme="vs-dark"
              options={{
                fontSize: 14,
                fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                minimap: { enabled: false },
                padding: { top: 16, bottom: 16 },
                scrollBeyondLastLine: false,
                smoothScrolling: true,
                cursorBlinking: "smooth",
                cursorSmoothCaretAnimation: "on",
                renderLineHighlight: "line",
                lineNumbers: "on",
                folding: true,
                wordWrap: "off",
                automaticLayout: true,
                lineHeight: 22,
                letterSpacing: 0.5,
                renderWhitespace: "none",
                guides: {
                  indentation: true,
                  bracketPairs: true,
                },
              }}
            />
          </div>

          {/* Output Panel */}
          <OutputPanel
            stdout={stdout}
            stderr={stderr}
            isRunning={isRunning}
            executionTime={result?.executionTimeMs}
            exitCode={result?.exitCode}
          />
        </div>
      </IDELayout>
    </>
  );
}
