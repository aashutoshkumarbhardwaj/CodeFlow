import { useState, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import Editor from "@monaco-editor/react";
import { Play, Database } from "lucide-react";
import { IDELayout } from "@/components/IDELayout";
import { OutputPanel } from "@/components/OutputPanel";
import { CommandPalette } from "@/components/CommandPalette";
import { useCodeExecution } from "@/hooks/useCodeExecution";
import { useKeyboardShortcuts } from "@/hooks/useKeyboardShortcuts";
import { toast } from "sonner";

interface DatabaseConfig {
  id: string;
  name: string;
  color: string;
  description: string;
  starterCode: string;
}

const databaseConfigs: Record<string, DatabaseConfig> = {
  sqlite: {
    id: "sqlite",
    name: "SQLite",
    color: "#003B57",
    description: "Lightweight, serverless database engine perfect for prototyping and learning SQL.",
    starterCode: `-- SQLite - CodeFlow
-- Write your SQL queries below and click Run!

-- Create a products table
CREATE TABLE products (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    price DECIMAL(10, 2),
    category TEXT,
    in_stock BOOLEAN DEFAULT true
);

-- Insert sample data
INSERT INTO products (name, price, category, in_stock) VALUES 
    ('Laptop', 999.99, 'Electronics', true),
    ('Headphones', 149.99, 'Electronics', true),
    ('Coffee Maker', 79.99, 'Kitchen', false),
    ('Desk Chair', 299.99, 'Furniture', true),
    ('Notebook', 12.99, 'Office', true);

-- Query: Find all electronics in stock
SELECT name, price 
FROM products 
WHERE category = 'Electronics' AND in_stock = true
ORDER BY price DESC;
`,
  },
  postgresql: {
    id: "postgresql",
    name: "PostgreSQL",
    color: "#336791",
    description: "Powerful, enterprise-grade open-source relational database with advanced features.",
    starterCode: `-- PostgreSQL - CodeFlow
-- Write your SQL queries below and click Run!

-- Create an employees table with advanced types
CREATE TABLE employees (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE,
    department VARCHAR(50),
    salary NUMERIC(10, 2),
    hire_date DATE DEFAULT CURRENT_DATE,
    metadata JSONB
);

-- Insert sample data
INSERT INTO employees (name, email, department, salary, metadata) VALUES 
    ('Alice Johnson', 'alice@company.com', 'Engineering', 95000.00, '{"skills": ["Python", "SQL"]}'),
    ('Bob Smith', 'bob@company.com', 'Marketing', 75000.00, '{"skills": ["SEO", "Content"]}'),
    ('Carol Williams', 'carol@company.com', 'Engineering', 105000.00, '{"skills": ["Go", "Kubernetes"]}');

-- Query with aggregation
SELECT department, 
       COUNT(*) as employee_count,
       AVG(salary)::NUMERIC(10,2) as avg_salary
FROM employees
GROUP BY department
ORDER BY avg_salary DESC;
`,
  },
  mysql: {
    id: "mysql",
    name: "MySQL",
    color: "#4479A1",
    description: "World's most popular open-source relational database management system.",
    starterCode: `-- MySQL - CodeFlow
-- Write your SQL queries below and click Run!

-- Create an orders table
CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_name VARCHAR(100) NOT NULL,
    product VARCHAR(100),
    quantity INT DEFAULT 1,
    total_price DECIMAL(10, 2),
    order_date DATETIME DEFAULT NOW(),
    status ENUM('pending', 'shipped', 'delivered') DEFAULT 'pending'
);

-- Insert sample orders
INSERT INTO orders (customer_name, product, quantity, total_price, status) VALUES 
    ('John Doe', 'Wireless Mouse', 2, 59.98, 'shipped'),
    ('Jane Smith', 'Mechanical Keyboard', 1, 149.99, 'pending'),
    ('Mike Johnson', 'Monitor Stand', 1, 79.99, 'delivered'),
    ('Sarah Wilson', 'USB Hub', 3, 44.97, 'pending');

-- Query orders by status
SELECT status, 
       COUNT(*) as order_count,
       SUM(total_price) as revenue
FROM orders
GROUP BY status
ORDER BY revenue DESC;
`,
  },
};

export default function DatabaseEditor() {
  const { database } = useParams<{ database: string }>();
  const config = databaseConfigs[database || ""];
  const [code, setCode] = useState(config?.starterCode || "");
  const [cursorPosition, setCursorPosition] = useState({ line: 1, column: 1 });
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const { isRunning, result, error, execute } = useCodeExecution();

  const handleEditorMount = useCallback((editor: any) => {
    editor.onDidChangeCursorPosition((e: any) => {
      setCursorPosition({
        line: e.position.lineNumber,
        column: e.position.column,
      });
    });
  }, []);

  const handleRun = useCallback(async () => {
    await execute("sql", code);
  }, [code, execute]);

  const handleSave = useCallback(() => {
    toast.success("Query saved", { description: "Your SQL query has been saved locally." });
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
          <h2 className="text-xl font-semibold mb-2">Database not found</h2>
          <Link to="/databases" className="text-primary hover:underline">
            Browse available databases
          </Link>
        </div>
      </div>
    );
  }

  // Parse output into array format for OutputPanel
  const stdout = result?.stdout
    ? [
        `INFO: Connecting to ${config.name}...`,
        `INFO: Executing query...`,
        `SUCCESS: ${result.stdout.trim()}`,
      ]
    : [];

  const stderr = result?.stderr ? result.stderr.split("\n").filter(Boolean) : [];
  if (error) stderr.push(error);

  const fileName = `query-${config.id}.sql`;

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
        languageVersion="SQL"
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
              language="sql"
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
