# Obsidian FASTA Language Support

Adds syntax highlighting for FASTA code blocks in Obsidian reading mode.

## Features

- **Purple** `> header` lines
- **Teal** `ATCG` sequence lines  
- **Green** left border
- Fold/unfold toggle (chevron in header bar)
- Copy button to clipboard
- Matches code-styler visual style

## Install

### Via BRAT
1. Install [BRAT](obsidian://show-plugin?id=obsidian42-brat)
2. Add `yang695460776-web/obsidian-fasta-lang` as a beta plugin

### Manual
Copy `main.js` and `manifest.json` to `.obsidian/plugins/obsidian-fasta-lang/` in your vault.

## Usage

In any note, create a FASTA code block:

````
```fasta
> Mus musculus TANK-binding kinase 1 (Tbk1), mRNA
ATGCAGAGCACCTCCAACCATCTGTGGCTCCTGTCTGATAT
> Another sequence
GCTAGCTAGCTAGCTAGC
```
````

Switch to **reading mode** to see the colors.

## Requirements

- Obsidian >= 1.0.0
- `code-styler` plugin: add `fasta` to its `excludedLanguages` setting to avoid conflicts

## License

MIT
