import { useNavigate } from "react-router-dom";
import { Play, Save, FileText, Database, BookOpen, Home, Code2 } from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onRun?: () => void;
  onSave?: () => void;
}

const languages = [
  "python", "javascript", "typescript", "java", "cpp", "csharp", "go",
  "rust", "kotlin", "swift", "ruby", "php", "bash", "dart", "r", "haskell", "assembly",
];

export function CommandPalette({ open, onOpenChange, onRun, onSave }: CommandPaletteProps) {
  const navigate = useNavigate();

  const runAction = (fn: () => void) => {
    onOpenChange(false);
    fn();
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>

        {(onRun || onSave) && (
          <CommandGroup heading="Actions">
            {onRun && (
              <CommandItem onSelect={() => runAction(onRun)}>
                <Play className="mr-2 h-4 w-4" />
                Run Code
                <CommandShortcut>⌘↵</CommandShortcut>
              </CommandItem>
            )}
            {onSave && (
              <CommandItem onSelect={() => runAction(onSave)}>
                <Save className="mr-2 h-4 w-4" />
                Save File
                <CommandShortcut>⌘S</CommandShortcut>
              </CommandItem>
            )}
          </CommandGroup>
        )}

        <CommandSeparator />

        <CommandGroup heading="Navigate">
          <CommandItem onSelect={() => runAction(() => navigate("/"))}>
            <Home className="mr-2 h-4 w-4" />
            Home
          </CommandItem>
          <CommandItem onSelect={() => runAction(() => navigate("/programming"))}>
            <Code2 className="mr-2 h-4 w-4" />
            Projects
          </CommandItem>
          <CommandItem onSelect={() => runAction(() => navigate("/databases"))}>
            <Database className="mr-2 h-4 w-4" />
            Databases
          </CommandItem>
          <CommandItem onSelect={() => runAction(() => navigate("/docs"))}>
            <BookOpen className="mr-2 h-4 w-4" />
            Documentation
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Open Language Editor">
          {languages.map((lang) => (
            <CommandItem
              key={lang}
              onSelect={() => runAction(() => navigate(`/editor/${lang}`))}
            >
              <FileText className="mr-2 h-4 w-4" />
              {lang.charAt(0).toUpperCase() + lang.slice(1)}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
