# mdx-serve

A simple CLI tool to serve and preview MDX files with a beautiful, responsive design.

## What is it?

A CLI tool that renders your MDX content with React and serves it on a local web server with a clean, responsive design and dark/light theme toggle.

## Features

- 🎨 Beautiful, responsive design with dark/light theme toggle
- 📱 Mobile-friendly layout
- 🚀 Fast MDX compilation and rendering
- 💻 Simple CLI interface
- 🌙 Automatic dark mode based on system preference

## Installation

### Global Installation (Recommended)

```bash
# Using bun (recommended)
bun install -g mdx-serve

# Using npm
npm install -g mdx-serve
```

### Local Development

```bash
# Clone the repository
git clone https://github.com/n4ze3m/mdx-serve.git
cd mdx-serve

# Install dependencies
bun install

# Link for global use
bun link
```

## Usage

```bash
# Serve any MDX or Markdown file
mdx-serve your-file.mdx
mdx-serve README.md

# The server will start at http://localhost:3000
```

## Examples

```bash
# Serve a documentation file
mdx-serve docs/getting-started.mdx

# Serve a blog post
mdx-serve posts/my-post.md

# Serve this README
mdx-serve README.md
```

## Requirements

- Node.js 18+ or Bun
- An MDX or Markdown file to serve