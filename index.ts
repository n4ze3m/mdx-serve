#!/usr/bin/env bun
import { Hono } from 'hono'
import { readFileSync, existsSync } from 'fs'
import { compile } from '@mdx-js/mdx'
import * as runtime from 'react/jsx-runtime'
import { renderToString } from 'react-dom/server'

const filepath = process.argv[2]
if (!filepath) {
  console.error('Usage: mdx-serve <file.mdx>')
  console.error('Example: mdx-serve README.md')
  process.exit(1)
}

if (!existsSync(filepath)) {
  console.error(`Error: File '${filepath}' not found`)
  process.exit(1)
}

const mdxSource = readFileSync(filepath, 'utf-8')

const compiled = String(await compile(mdxSource, { outputFormat: 'function-body' }))

const MDXContent = new Function(String(compiled))({ ...runtime }).default

const app = new Hono()

app.get('/', (c) => {
  const html = renderToString(MDXContent({}))
  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>MDX Preview</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg: #fdfdfd;
      --fg: #1D1D1D;
      --accent: #2563eb;
      --muted: #6b7280;
      --radius: 10px;
      --code-bg: #1e1e1e;
      --code-fg: #d4d4d4;
    }
    [data-theme="dark"] {
      --bg: #1f1e21;
      --fg: #e2e8f0;
      --accent: #10b981;
      --muted: #94a3b8;
      --code-bg: #2a2a2a;
      --code-fg: #f8fafc;
    }
    @media (prefers-color-scheme: dark) {
      :root:not([data-theme="light"]) {
        --bg: #1f1e21;
        --fg: #e2e8f0;
        --accent: #10b981;
        --muted: #94a3b8;
        --code-bg: #2a2a2a;
        --code-fg: #f8fafc;
      }
    }
    * {
      box-sizing: border-box;
    }
    body {
      margin: 0;
      font-family: 'Inter', system-ui, -apple-system, sans-serif;
      line-height: 1.7;
      background: var(--bg);
      color: var(--fg);
      max-width: 860px;
      padding: 2rem;
      margin: auto;
    }
    h1, h2, h3, h4 {
      margin-top: 2rem;
      margin-bottom: 1rem;
      line-height: 1.3;
      font-weight: 600;
    }
    h1 {
      font-size: 2.25rem;
      color: var(--accent);
    }
    h2 {
      font-size: 1.75rem;
      border-bottom: 2px solid var(--muted);
      padding-bottom: 0.3rem;
    }
    h3 {
      font-size: 1.4rem;
    }
    p {
      margin: 1rem 0;
      color: var(--fg);
    }
    a {
      color: var(--accent);
      text-decoration: none;
      font-weight: 500;
    }
    a:hover {
      text-decoration: underline;
    }
    ul, ol {
      padding-left: 1.5rem;
    }
    blockquote {
      border-left: 4px solid var(--accent);
      margin: 1.5rem 0;
      padding-left: 1rem;
      color: var(--muted);
      font-style: italic;
    }
    pre {
      background: var(--code-bg);
      color: var(--code-fg);
      padding: 1rem;
      border-radius: var(--radius);
      overflow-x: auto;
      margin: 1.5rem 0;
      font-size: 0.9rem;
    }
    code {
      font-family: monospace;
      background: var(--code-bg);
      color: var(--code-fg);
      padding: 0.2em 0.4em;
      border-radius: 4px;
    }
    table {
      border-collapse: collapse;
      margin: 1.5rem 0;
      width: 100%;
    }
    th, td {
      border: 1px solid var(--muted);
      padding: 0.6rem 0.8rem;
      text-align: left;
    }
    th {
      background: var(--muted);
      color: var(--bg);
    }
    .theme-toggle {
      position: fixed;
      bottom: 1rem;
      right: 1rem;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      border: 2px solid var(--muted);
      background: var(--bg);
      color: var(--fg);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
      transition: all 0.3s ease;
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    }
    .theme-toggle:hover {
      background: var(--accent);
      color: var(--bg);
      transform: scale(1.1);
    }
    .theme-toggle .sun {
      display: none;
    }
    .theme-toggle .moon {
      display: block;
    }
    [data-theme="dark"] .theme-toggle .sun {
      display: block;
    }
    [data-theme="dark"] .theme-toggle .moon {
      display: none;
    }
    [data-theme="light"] .theme-toggle .sun {
      display: none;
    }
    [data-theme="light"] .theme-toggle .moon {
      display: block;
    }
  </style>
</head>
<body>
  ${html}
  <button class="theme-toggle" onclick="toggleTheme()" aria-label="Toggle theme">
    <span class="sun">☀️</span>
    <span class="moon">🌙</span>
  </button>
  <script>
    function toggleTheme() {
      const html = document.documentElement;
      const currentTheme = html.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
    }
    
    // Initialize theme on page load
    function initTheme() {
      const savedTheme = localStorage.getItem('theme');
      const html = document.documentElement;
      
      if (savedTheme) {
        html.setAttribute('data-theme', savedTheme);
      } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        html.setAttribute('data-theme', 'dark');
      } else {
        html.setAttribute('data-theme', 'light');
      }
    }
    
    // Run on page load
    initTheme();
  </script>
</body>
</html>`)
})

export default app