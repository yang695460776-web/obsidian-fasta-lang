const obsidian = require('obsidian');

const CSS = `
.fasta-wrap{
  margin:0.5em 0;
  border-radius:10px;
  background:var(--code-background,#1e1e1e);
  border-left:3px solid #50fa7b;
  overflow:hidden;
}
.fasta-header-bar{
  display:flex;align-items:center;justify-content:space-between;
  padding:0.3em 0.8em;
  font-size:var(--code-size,13px);
  color:var(--text-muted);
  background:var(--code-background,#1e1e1e);
  user-select:none;
  border-bottom:1px solid var(--background-modifier-border);
}
.fasta-header-bar .fasta-lang-tag{
  font-weight:600;color:var(--code-comment,#bd93f9);
  text-transform:uppercase;font-size:0.9em;
}
.fasta-fold-chevron,
.fasta-fold-chevron:focus,
.fasta-fold-chevron:active,
.fasta-fold-chevron:focus-visible{
  display:inline-block;transition:transform 0.2s;
  cursor:pointer;color:var(--text-muted);
  font-size:14px;line-height:1;padding:0;
  border:0!important;outline:0!important;box-shadow:none!important;
  background:0!important;-webkit-appearance:none;
}
.fasta-fold-chevron:hover{color:var(--text-normal)!important;background:0!important}
.fasta-copy-btn{
  cursor:pointer;color:var(--text-muted);font-size:12px;
  line-height:1;padding:2px 6px;border:none;background:none;
  opacity:0;transition:opacity 0.15s;
}
.fasta-wrap:hover .fasta-copy-btn,.fasta-folded .fasta-copy-btn{opacity:1}
.fasta-copy-btn:hover{color:var(--text-normal)}
.fasta-block{
  margin:0 !important;
  padding:0.6em 0.8em !important;
  background:transparent !important;
  border:none !important;
  border-radius:0 !important;
  font-family:var(--font-monospace,monospace);
}
.fasta-block code{color:#50fa7b}
.fasta-header{color:#bd93f9 !important;font-weight:600}
.fasta-sequence{color:#80cbc4 !important}
.fasta-folded .fasta-block{display:none}
.fasta-folded .fasta-header-bar{border-bottom:none;border-radius:0 6px 6px 0}
.fasta-folded .fasta-fold-chevron{transform:rotate(-90deg)}
.fasta-wrap + .edit-block-button,
.fasta-wrap + .code-block-flair,
.markdown-rendered .fasta-wrap ~ .edit-block-button{display:none !important}
`;

let injected = new WeakSet();

module.exports = class extends obsidian.Plugin {
    async onload() {
        this.registerMarkdownCodeBlockProcessor("fasta", (source, el) => {
            const doc = el.ownerDocument;
            if (!injected.has(doc)) {
                const style = doc.createElement('style');
                style.textContent = CSS;
                doc.head.appendChild(style);
                injected.add(doc);
            }

            const wrap = doc.createElement('div');
            wrap.className = 'fasta-wrap';

            // Header bar (始终可见)
            const bar = doc.createElement('div');
            bar.className = 'fasta-header-bar';

            const tag = doc.createElement('span');
            tag.className = 'fasta-lang-tag';
            tag.textContent = 'FASTA';

            const actions = doc.createElement('span');
            actions.style.cssText = 'display:flex;align-items:center;gap:8px;';

            const copyBtn = doc.createElement('button');
            copyBtn.className = 'fasta-copy-btn';
            copyBtn.className = 'fasta-copy-btn';
            copyBtn.textContent = '📋';
            copyBtn.title = 'Copy';
            copyBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                navigator.clipboard.writeText(source).then(() => {
                    copyBtn.textContent = '✓';
                    setTimeout(() => { copyBtn.textContent = '📋'; }, 1500);
                });
            });

            const foldBtn = doc.createElement('button');
            foldBtn.className = 'fasta-fold-chevron';
            foldBtn.textContent = '▾';

            actions.appendChild(copyBtn);
            actions.appendChild(foldBtn);
            bar.appendChild(tag);
            bar.appendChild(actions);

            // Code block
            const pre = doc.createElement('pre');
            pre.className = 'language-fasta fasta-block';

            const code = doc.createElement('code');
            code.className = 'language-fasta';

            const lines = source.split('\n');
            for (let i = 0; i < lines.length; i++) {
                const line = lines[i];
                const isHeader = /^[>;]/.test(line);
                const span = doc.createElement('span');
                span.className = isHeader ? 'fasta-header' : 'fasta-sequence';
                span.textContent = line;
                code.appendChild(span);
                if (i < lines.length - 1) code.appendChild(doc.createElement('br'));
            }

            pre.appendChild(code);

            // Fold toggle
            foldBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                wrap.classList.toggle('fasta-folded');
                foldBtn.textContent = wrap.classList.contains('fasta-folded') ? '▸' : '▾';
            });

            wrap.appendChild(bar);
            wrap.appendChild(pre);
            el.appendChild(wrap);

            // 干掉 Obsidian 自带的 </> 和 edit 按钮
            requestAnimationFrame(() => {
                const parent = wrap.parentElement;
                if (parent) {
                    parent.querySelectorAll('.edit-block-button,.code-block-flair').forEach(e => e.remove());
                }
            });
        });
    }
};
