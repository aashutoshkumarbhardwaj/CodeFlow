import { useEffect, useCallback } from "react";

interface ShortcutActions {
  onRun?: () => void;
  onSave?: () => void;
  onCommandPalette?: () => void;
}

export function useKeyboardShortcuts({ onRun, onSave, onCommandPalette }: ShortcutActions) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      const isMod = e.ctrlKey || e.metaKey;

      if (isMod && e.key === "Enter") {
        e.preventDefault();
        onRun?.();
      }

      if (isMod && e.key === "s") {
        e.preventDefault();
        onSave?.();
      }

      if (isMod && e.key === "k") {
        e.preventDefault();
        onCommandPalette?.();
      }
    },
    [onRun, onSave, onCommandPalette]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);
}
