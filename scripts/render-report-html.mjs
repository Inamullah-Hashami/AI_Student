import { readFile, writeFile } from 'node:fs/promises';

const source = await readFile(new URL('../docs/FINAL_PROJECT_REPORT.md', import.meta.url), 'utf8');
const escapeHtml = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const inline = (value) => escapeHtml(value)
  .replace(/&lt;(https?:\/\/[^&]+)&gt;/g, '<a href="$1">$1</a>')
  .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '<a href="$2">$1</a>')
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  .replace(/`(.+?)`/g, '<code>$1</code>');

const lines = source.split(/\r?\n/);
const headings = lines.map((line) => line.match(/^## (\d+\. .+)$/)?.[1]).filter(Boolean);
const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const flow = '<div class="flow"><span>Student chooses a study tool</span><b>↓</b><span>Student enters topic, level, material, or planning details</span><b>↓</b><span>Server validates request size and inputs</span><b>↓</b><span>Tool prompt and JSON schema are sent to Gemini</span><b>↓</b><span>Server validates the Gemini response</span><b>↓</b><span>Result is displayed and may be saved in browser storage</span></div>';
const html = [];
let listType = '';
let tableRows = [];
let codeLines = [];
let codeLanguage = '';

function closeList() { if (listType) html.push(`</${listType}>`); listType = ''; }
function closeTable() {
  if (!tableRows.length) return;
  const rows = tableRows.filter((row) => !/^\|[\s|:-]+\|$/.test(row));
  const cells = (row) => row.split('|').slice(1, -1).map((cell) => cell.trim());
  html.push('<table><thead><tr>' + cells(rows[0]).map((cell) => `<th>${inline(cell)}</th>`).join('') + '</tr></thead><tbody>' + rows.slice(1).map((row) => '<tr>' + cells(row).map((cell) => `<td>${inline(cell)}</td>`).join('') + '</tr>').join('') + '</tbody></table>');
  tableRows = [];
}

for (const line of lines) {
  if (line.startsWith('```')) {
    if (!codeLanguage && codeLines.length === 0) {
      codeLanguage = line.slice(3).trim() || 'text';
      closeList(); closeTable();
    } else {
      if (codeLanguage === 'mermaid') html.push(flow);
      else html.push(`<pre><code>${escapeHtml(codeLines.join('\n'))}</code></pre>`);
      codeLanguage = ''; codeLines = [];
    }
    continue;
  }
  if (codeLanguage) { codeLines.push(line); continue; }

  const heading = line.match(/^(#{1,2}) (.*)$/);
  if (heading) {
    closeList(); closeTable();
    const level = heading[1].length;
    const id = slug(heading[2]);
    html.push(`<h${level} id="${id}">${inline(heading[2])}</h${level}>`);
    continue;
  }
  if (line.startsWith('|')) { closeList(); tableRows.push(line); continue; }
  closeTable();
  if (!line.trim()) { closeList(); continue; }
  if (line.startsWith('> ')) { closeList(); html.push(`<blockquote>${inline(line.slice(2))}</blockquote>`); continue; }
  const item = line.match(/^\s*(- |\d+\. )(.*)$/);
  if (item) {
    const nextType = item[1] === '- ' ? 'ul' : 'ol';
    if (listType && listType !== nextType) closeList();
    if (!listType) { listType = nextType; html.push(`<${listType}>`); }
    html.push(`<li>${inline(item[2])}</li>`);
    continue;
  }
  closeList();
  html.push(`<p>${inline(line)}</p>`);
}
closeList(); closeTable();

const contents = headings.map((heading) => `<li><a href="#${slug(heading)}">${inline(heading)}</a></li>`).join('');
const toc = `<nav class="toc"><h2>Table of Contents</h2><ul>${contents}</ul></nav>`;
const body = html.join('\n').replace('<h2 id="executive-summary">Executive summary</h2>', `${toc}<h2 id="executive-summary">Executive summary</h2>`);
const document = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>AI Student Assistant - Final Project Documentation</title><style>
@page{size:A4;margin:17mm 16mm 19mm;@bottom-right{content:"AI Student Assistant  |  Page " counter(page);font:8pt Arial;color:#64748b}}*{box-sizing:border-box}body{margin:0;font:10.5pt/1.5 Arial,Helvetica,sans-serif;color:#1f2937}h1{font-size:29pt;line-height:1.08;color:#173d8f;margin:0 0 14pt;letter-spacing:-.5pt}h2{font-size:16pt;color:#1d4ed8;border-bottom:1px solid #cbdcf8;padding:0 0 5pt;margin:20pt 0 8pt;page-break-after:avoid}h3{font-size:12pt;color:#334155;margin:14pt 0 5pt;page-break-after:avoid}p{margin:5pt 0 8pt}li{margin:3pt 0}ul,ol{padding-left:21pt;margin:5pt 0 10pt}table{width:100%;border-collapse:collapse;margin:9pt 0 13pt;font-size:9pt}th{background:#eaf1ff;color:#173d8f;text-align:left}th,td{border:1px solid #cbd5e1;padding:5pt 6pt;vertical-align:top}tr{page-break-inside:avoid}blockquote{border-left:3px solid #d97706;background:#fffbeb;margin:10pt 0;padding:8pt 10pt;color:#78350f}code{font:9pt Consolas,monospace;background:#f1f5f9;padding:1px 3px;border-radius:3px}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#f8fafc;border:1px solid #e2e8f0;border-radius:6px;padding:8pt;font:8.5pt Consolas,monospace}a{color:#1d4ed8;text-decoration:none}.toc{break-before:page;page-break-before:always;break-after:page;page-break-after:always;border:1px solid #dbeafe;border-radius:8px;background:#f8fbff;padding:13pt 15pt;margin:0;min-height:245mm}.toc h2{font-size:18pt;border:0;margin:0 0 12pt;padding:0}.toc ul{columns:2;margin:0;padding-left:16pt}.toc li{margin:5pt 0}.flow{display:grid;justify-items:center;gap:3pt;margin:12pt auto 17pt;page-break-inside:avoid}.flow span{display:block;width:88%;padding:7pt 10pt;border:1px solid #93c5fd;border-radius:7px;background:#eff6ff;color:#1e3a8a;text-align:center}.flow b{color:#2563eb}.cover-meta{font-size:11pt;line-height:1.65}.cover-meta p{margin:3pt 0}.cover-rule{height:3px;background:linear-gradient(90deg,#2563eb,#6366f1);border:0;margin:15pt 0}.muted{color:#64748b}</style></head><body>${body}</body></html>`;
await writeFile(new URL('../docs/FINAL_PROJECT_REPORT.html', import.meta.url), document, 'utf8');
console.log('Rendered docs/FINAL_PROJECT_REPORT.html from the Markdown report.');
