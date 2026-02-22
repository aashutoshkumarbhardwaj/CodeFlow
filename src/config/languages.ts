export interface LanguageConfig {
  id: string;
  name: string;
  extension: string;
  monacoLanguage: string;
  color: string;
  version: string;
  starterCode: string;
  description: string;
}

export const languageConfigs: Record<string, LanguageConfig> = {
  python: {
    id: "python",
    name: "Python",
    extension: ".py",
    monacoLanguage: "python",
    color: "#3776AB",
    version: "3.11",
    description: "High-level, general-purpose programming language known for its readability and versatility.",
    starterCode: `# Python 3.11 - CodeFlow
# Write your code below and click Run!

def greet(name):
    """A simple greeting function"""
    return f"Hello, {name}! Welcome to CodeFlow 🚀"

def fibonacci(n):
    """Generate first n Fibonacci numbers"""
    sequence = []
    a, b = 0, 1
    for _ in range(n):
        sequence.append(a)
        a, b = b, a + b
    return sequence

# Main execution
print(greet("Developer"))
print(f"Fibonacci sequence: {fibonacci(10)}")
`,
  },
  javascript: {
    id: "javascript",
    name: "JavaScript",
    extension: ".js",
    monacoLanguage: "javascript",
    color: "#F7DF1E",
    version: "ES2023",
    description: "The programming language of the web, enabling dynamic and interactive content.",
    starterCode: `// JavaScript ES2023 - CodeFlow
// Write your code below and click Run!

const greet = (name) => {
  return \`Hello, \${name}! Welcome to CodeFlow 🚀\`;
};

const fibonacci = (n) => {
  const sequence = [];
  let a = 0, b = 1;
  for (let i = 0; i < n; i++) {
    sequence.push(a);
    [a, b] = [b, a + b];
  }
  return sequence;
};

// Main execution
console.log(greet("Developer"));
console.log("Fibonacci sequence:", fibonacci(10));
`,
  },
  typescript: {
    id: "typescript",
    name: "TypeScript",
    extension: ".ts",
    monacoLanguage: "typescript",
    color: "#3178C6",
    version: "5.0",
    description: "JavaScript with syntax for types, enabling better tooling and scalability.",
    starterCode: `// TypeScript 5.0 - CodeFlow
// Write your code below and click Run!

interface User {
  name: string;
  role: "admin" | "user" | "guest";
}

const greet = (user: User): string => {
  return \`Hello, \${user.name}! You are logged in as \${user.role} 🚀\`;
};

const fibonacci = (n: number): number[] => {
  const sequence: number[] = [];
  let a = 0, b = 1;
  for (let i = 0; i < n; i++) {
    sequence.push(a);
    [a, b] = [b, a + b];
  }
  return sequence;
};

// Main execution
const user: User = { name: "Developer", role: "admin" };
console.log(greet(user));
console.log("Fibonacci sequence:", fibonacci(10));
`,
  },
  java: {
    id: "java",
    name: "Java",
    extension: ".java",
    monacoLanguage: "java",
    color: "#ED8B00",
    version: "21",
    description: "Enterprise-grade, object-oriented language for building robust applications.",
    starterCode: `// Java 21 - CodeFlow
// Write your code below and click Run!

import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        System.out.println(greet("Developer"));
        System.out.println("Fibonacci: " + fibonacci(10));
    }
    
    static String greet(String name) {
        return "Hello, " + name + "! Welcome to CodeFlow 🚀";
    }
    
    static List<Integer> fibonacci(int n) {
        List<Integer> sequence = new ArrayList<>();
        int a = 0, b = 1;
        for (int i = 0; i < n; i++) {
            sequence.add(a);
            int temp = a + b;
            a = b;
            b = temp;
        }
        return sequence;
    }
}
`,
  },
  cpp: {
    id: "cpp",
    name: "C++",
    extension: ".cpp",
    monacoLanguage: "cpp",
    color: "#00599C",
    version: "C++20",
    description: "High-performance language for systems programming, games, and real-time applications.",
    starterCode: `// C++20 - CodeFlow
// Write your code below and click Run!

#include <iostream>
#include <vector>
#include <string>

std::string greet(const std::string& name) {
    return "Hello, " + name + "! Welcome to CodeFlow 🚀";
}

std::vector<int> fibonacci(int n) {
    std::vector<int> sequence;
    int a = 0, b = 1;
    for (int i = 0; i < n; i++) {
        sequence.push_back(a);
        int temp = a + b;
        a = b;
        b = temp;
    }
    return sequence;
}

int main() {
    std::cout << greet("Developer") << std::endl;
    
    auto fib = fibonacci(10);
    std::cout << "Fibonacci: ";
    for (int num : fib) {
        std::cout << num << " ";
    }
    std::cout << std::endl;
    
    return 0;
}
`,
  },
  csharp: {
    id: "csharp",
    name: "C#",
    extension: ".cs",
    monacoLanguage: "csharp",
    color: "#512BD4",
    version: "12",
    description: "Modern language for Windows, web, and game development with Unity.",
    starterCode: `// C# 12 - CodeFlow
// Write your code below and click Run!

using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        Console.WriteLine(Greet("Developer"));
        Console.WriteLine($"Fibonacci: [{string.Join(", ", Fibonacci(10))}]");
    }
    
    static string Greet(string name)
    {
        return $"Hello, {name}! Welcome to CodeFlow 🚀";
    }
    
    static List<int> Fibonacci(int n)
    {
        var sequence = new List<int>();
        int a = 0, b = 1;
        for (int i = 0; i < n; i++)
        {
            sequence.Add(a);
            (a, b) = (b, a + b);
        }
        return sequence;
    }
}
`,
  },
  go: {
    id: "go",
    name: "Go",
    extension: ".go",
    monacoLanguage: "go",
    color: "#00ADD8",
    version: "1.21",
    description: "Simple, reliable language built by Google for scalable systems.",
    starterCode: `// Go 1.21 - CodeFlow
// Write your code below and click Run!

package main

import "fmt"

func greet(name string) string {
    return fmt.Sprintf("Hello, %s! Welcome to CodeFlow 🚀", name)
}

func fibonacci(n int) []int {
    sequence := make([]int, n)
    a, b := 0, 1
    for i := 0; i < n; i++ {
        sequence[i] = a
        a, b = b, a+b
    }
    return sequence
}

func main() {
    fmt.Println(greet("Developer"))
    fmt.Println("Fibonacci:", fibonacci(10))
}
`,
  },
  php: {
    id: "php",
    name: "PHP",
    extension: ".php",
    monacoLanguage: "php",
    color: "#777BB4",
    version: "8.3",
    description: "Popular server-side scripting language powering millions of websites.",
    starterCode: `<?php
// PHP 8.3 - CodeFlow
// Write your code below and click Run!

function greet(string $name): string {
    return "Hello, {$name}! Welcome to CodeFlow 🚀";
}

function fibonacci(int $n): array {
    $sequence = [];
    $a = 0;
    $b = 1;
    for ($i = 0; $i < $n; $i++) {
        $sequence[] = $a;
        $temp = $a + $b;
        $a = $b;
        $b = $temp;
    }
    return $sequence;
}

// Main execution
echo greet("Developer") . "\\n";
echo "Fibonacci: " . implode(", ", fibonacci(10)) . "\\n";
`,
  },
  sql: {
    id: "sql",
    name: "SQL",
    extension: ".sql",
    monacoLanguage: "sql",
    color: "#336791",
    version: "Standard",
    description: "Query language for managing and analyzing relational database data.",
    starterCode: `-- SQL - CodeFlow
-- Write your queries below and click Run!

-- Create a sample table
CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT UNIQUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample data
INSERT INTO users (id, name, email) VALUES 
    (1, 'Alice', 'alice@example.com'),
    (2, 'Bob', 'bob@example.com'),
    (3, 'Charlie', 'charlie@example.com');

-- Query the data
SELECT * FROM users ORDER BY name;
`,
  },
  rust: {
    id: "rust",
    name: "Rust",
    extension: ".rs",
    monacoLanguage: "rust",
    color: "#DEA584",
    version: "1.75",
    description: "Memory-safe systems language for performance-critical applications.",
    starterCode: `// Rust 1.75 - CodeFlow
// Write your code below and click Run!

fn greet(name: &str) -> String {
    format!("Hello, {}! Welcome to CodeFlow 🚀", name)
}

fn fibonacci(n: usize) -> Vec<u64> {
    let mut seq = Vec::new();
    let (mut a, mut b) = (0u64, 1u64);
    for _ in 0..n {
        seq.push(a);
        let temp = a + b;
        a = b;
        b = temp;
    }
    seq
}

fn main() {
    println!("{}", greet("Developer"));
    println!("Fibonacci: {:?}", fibonacci(10));
}
`,
  },
  kotlin: {
    id: "kotlin",
    name: "Kotlin",
    extension: ".kt",
    monacoLanguage: "kotlin",
    color: "#7F52FF",
    version: "1.9",
    description: "Modern, concise language for Android, server-side, and multiplatform development.",
    starterCode: `// Kotlin 1.9 - CodeFlow
// Write your code below and click Run!

fun greet(name: String): String {
    return "Hello, $name! Welcome to CodeFlow 🚀"
}

fun fibonacci(n: Int): List<Long> {
    val sequence = mutableListOf<Long>()
    var a = 0L; var b = 1L
    repeat(n) {
        sequence.add(a)
        val temp = a + b; a = b; b = temp
    }
    return sequence
}

fun main() {
    println(greet("Developer"))
    println("Fibonacci: \${fibonacci(10)}")
}
`,
  },
  swift: {
    id: "swift",
    name: "Swift",
    extension: ".swift",
    monacoLanguage: "swift",
    color: "#F05138",
    version: "5.9",
    description: "Fast, safe language by Apple for iOS, macOS, and beyond.",
    starterCode: `// Swift 5.9 - CodeFlow
// Write your code below and click Run!

func greet(_ name: String) -> String {
    return "Hello, \\(name)! Welcome to CodeFlow 🚀"
}

func fibonacci(_ n: Int) -> [Int] {
    var seq = [Int]()
    var a = 0, b = 1
    for _ in 0..<n {
        seq.append(a)
        let temp = a + b; a = b; b = temp
    }
    return seq
}

print(greet("Developer"))
print("Fibonacci: \\(fibonacci(10))")
`,
  },
  ruby: {
    id: "ruby",
    name: "Ruby",
    extension: ".rb",
    monacoLanguage: "ruby",
    color: "#CC342D",
    version: "3.3",
    description: "Elegant, productive language optimized for developer happiness.",
    starterCode: `# Ruby 3.3 - CodeFlow
# Write your code below and click Run!

def greet(name)
  "Hello, #{name}! Welcome to CodeFlow 🚀"
end

def fibonacci(n)
  seq = []
  a, b = 0, 1
  n.times do
    seq << a
    a, b = b, a + b
  end
  seq
end

puts greet("Developer")
puts "Fibonacci: #{fibonacci(10)}"
`,
  },
  bash: {
    id: "bash",
    name: "Bash",
    extension: ".sh",
    monacoLanguage: "shell",
    color: "#4EAA25",
    version: "5.2",
    description: "Unix shell scripting for automation and system administration.",
    starterCode: `#!/bin/bash
# Bash 5.2 - CodeFlow
# Write your code below and click Run!

greet() {
    echo "Hello, $1! Welcome to CodeFlow 🚀"
}

fibonacci() {
    local n=$1
    local a=0 b=1
    local seq=""
    for ((i=0; i<n; i++)); do
        seq="$seq $a"
        local temp=$((a + b))
        a=$b
        b=$temp
    done
    echo $seq
}

greet "Developer"
echo "Fibonacci: $(fibonacci 10)"
`,
  },
  dart: {
    id: "dart",
    name: "Dart",
    extension: ".dart",
    monacoLanguage: "dart",
    color: "#0175C2",
    version: "3.2",
    description: "Client-optimized language for building fast apps on any platform with Flutter.",
    starterCode: `// Dart 3.2 - CodeFlow
// Write your code below and click Run!

String greet(String name) {
  return 'Hello, $name! Welcome to CodeFlow 🚀';
}

List<int> fibonacci(int n) {
  List<int> seq = [];
  int a = 0, b = 1;
  for (int i = 0; i < n; i++) {
    seq.add(a);
    int temp = a + b; a = b; b = temp;
  }
  return seq;
}

void main() {
  print(greet('Developer'));
  print('Fibonacci: \${fibonacci(10)}');
}
`,
  },
  r: {
    id: "r",
    name: "R",
    extension: ".r",
    monacoLanguage: "r",
    color: "#276DC3",
    version: "4.3",
    description: "Statistical computing and graphics language for data analysis.",
    starterCode: `# R 4.3 - CodeFlow
# Write your code below and click Run!

greet <- function(name) {
  paste0("Hello, ", name, "! Welcome to CodeFlow 🚀")
}

fibonacci <- function(n) {
  seq <- numeric(n)
  a <- 0; b <- 1
  for (i in 1:n) {
    seq[i] <- a
    temp <- a + b; a <- b; b <- temp
  }
  return(seq)
}

cat(greet("Developer"), "\\n")
cat("Fibonacci:", fibonacci(10), "\\n")
`,
  },
  haskell: {
    id: "haskell",
    name: "Haskell",
    extension: ".hs",
    monacoLanguage: "haskell",
    color: "#5D4F85",
    version: "9.6",
    description: "Purely functional language with strong static typing and lazy evaluation.",
    starterCode: `-- Haskell 9.6 - CodeFlow
-- Write your code below and click Run!

greet :: String -> String
greet name = "Hello, " ++ name ++ "! Welcome to CodeFlow 🚀"

fibonacci :: Int -> [Int]
fibonacci n = take n fibs
  where fibs = 0 : 1 : zipWith (+) fibs (tail fibs)

main :: IO ()
main = do
  putStrLn (greet "Developer")
  putStrLn ("Fibonacci: " ++ show (fibonacci 10))
`,
  },
  assembly: {
    id: "assembly",
    name: "Assembly",
    extension: ".asm",
    monacoLanguage: "mips",
    color: "#6E4C13",
    version: "x86-64",
    description: "Low-level language for direct hardware control and maximum performance.",
    starterCode: `; x86-64 Assembly (NASM) - CodeFlow
; Write your code below and click Run!

section .data
    msg db "Hello, Developer! Welcome to CodeFlow", 10
    len equ $ - msg

section .text
    global _start

_start:
    ; Write message to stdout
    mov rax, 1          ; sys_write
    mov rdi, 1          ; stdout
    mov rsi, msg        ; message
    mov rdx, len        ; length
    syscall

    ; Exit
    mov rax, 60         ; sys_exit
    xor rdi, rdi        ; exit code 0
    syscall
`,
  },
};

export const getLanguageConfig = (languageId: string): LanguageConfig | undefined => {
  return languageConfigs[languageId];
};
