'use client';

import { Fragment, useState, type ReactNode } from 'react';
import { buildYouTubeEmbedUrl, getR2ProxyUrl, parseYouTubeId } from '@/lib/resources/embed';
import { ResourceRenderer } from '@/components/resources/ResourceRenderer';
import { MobileReadingFrame } from '@/components/resources/MobileReadingFrame';
import type { LessonBlock } from '@/lib/lessons/content-blocks';

function inline(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\(https?:\/\/[^\s)]+\))/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith('*') && part.endsWith('*')) return <em key={i}>{part.slice(1, -1)}</em>;
    const link = part.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);
    if (link) return <a key={i} href={link[2]} className="text-blue-700 underline" target="_blank" rel="noreferrer">{link[1]}</a>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}

export function FormattedLessonText({ text }: { text: string }) {
  const lines = text.split('\n');
  const output: ReactNode[] = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    if (heading) {
      output.push(heading[1].length === 1
        ? <h2 key={i} className="text-xl font-bold">{inline(heading[2])}</h2>
        : <h3 key={i} className="text-lg font-semibold">{inline(heading[2])}</h3>);
    } else if (/^[-*]\s+|^\d+\.\s+/.test(line)) {
      const start = i;
      const ordered = /^\d+\./.test(line);
      const items: ReactNode[] = [];
      const pattern = ordered ? /^\d+\.\s+/ : /^[-*]\s+/;
      while (i < lines.length && pattern.test(lines[i].trim())) {
        items.push(<li key={i}>{inline(lines[i].trim().replace(pattern, ''))}</li>);
        i++;
      }
      i--;
      output.push(ordered ? <ol key={start} className="list-decimal pl-6">{items}</ol> : <ul key={start} className="list-disc pl-6">{items}</ul>);
    } else if (/^>\s?/.test(line)) {
      const start = i;
      const quoteLines: string[] = [];
      while (i < lines.length && /^>\s?/.test(lines[i].trim())) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      i--;
      const isNote = /^\[!NOTE\](?:\s|$)/i.test(quoteLines[0]);
      if (isNote) quoteLines[0] = quoteLines[0].replace(/^\[!NOTE\]\s*/i, '');
      const contents = quoteLines.filter(Boolean).map((part, index) => <p key={index}>{inline(part)}</p>);
      output.push(isNote
        ? <aside key={start} className="space-y-1 rounded-r-lg border-l-4 border-amber-400 bg-amber-50 p-3"><strong className="text-amber-900">Note</strong>{contents}</aside>
        : <blockquote key={start} className="space-y-1 rounded-r-lg border-l-4 border-blue-400 bg-blue-50 p-3">{contents}</blockquote>);
    } else if (line.includes('|') && i + 1 < lines.length && /^[\s|:-]+$/.test(lines[i + 1].trim())) {
      const start = i;
      const cells = (s: string) => s.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
      const head = cells(line);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].includes('|')) { rows.push(cells(lines[i])); i++; }
      i--;
      output.push(<div key={start} className="overflow-x-auto"><table className="w-full border-collapse text-left">
        <thead><tr>{head.map((c, n) => <th key={n} className="border p-2">{inline(c)}</th>)}</tr></thead>
        <tbody>{rows.map((row, n) => <tr key={n}>{row.map((c, j) => <td key={j} className="border p-2">{inline(c)}</td>)}</tr>)}</tbody>
      </table></div>);
    } else {
      output.push(<p key={i}>{inline(line)}</p>);
    }
  }
  return <div className="space-y-3 leading-relaxed text-slate-700">{output}</div>;
}

function MediaBlock({ block, cacheScope }: { block: Exclude<LessonBlock, { type: 'TEXT' }>; cacheScope?: string }) {
  const [open, setOpen] = useState(false);
  const [failedUrl, setFailedUrl] = useState('');
  if (!/^(https?:\/\/|r2:\/\/)/i.test(block.payload.url)) return <p className="text-sm text-slate-500">Media has not been added yet.</p>;
  const url = block.payload.url.startsWith('r2://') ? getR2ProxyUrl(block.payload.url) : block.payload.url;
  if (!url) return null;
  if (block.type === 'IMAGE') {
    if (failedUrl === url) return <p role="status" className="text-sm text-slate-500">Image unavailable.</p>;
    return <figure className="space-y-2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={url} alt={block.payload.alt} loading="lazy" decoding="async" onError={() => setFailedUrl(url)}
        className={`mx-auto h-auto w-full rounded-xl ${block.payload.width === 'small' ? 'max-w-sm' : block.payload.width === 'medium' ? 'max-w-2xl' : ''}`} />
      {block.payload.caption && <figcaption className="text-center text-sm text-slate-500">{block.payload.caption}</figcaption>}
    </figure>;
  }
  if (block.type === 'VIDEO') {
    const youtube = parseYouTubeId(url);
    return <figure className="space-y-2">
      {open ? youtube?.videoId || youtube?.playlistId
        ? <iframe title={block.payload.caption || 'Lesson video'} src={buildYouTubeEmbedUrl(youtube.videoId, youtube.startSeconds, youtube.playlistId)} className="aspect-video w-full rounded-xl" allow="fullscreen; picture-in-picture" allowFullScreen loading="lazy" />
        : <video src={url} controls preload="none" className="aspect-video w-full rounded-xl" />
        : <button type="button" onClick={() => setOpen(true)} className="rounded-lg border px-4 py-2">Load video</button>}
      {block.payload.caption && <figcaption className="text-sm text-slate-500">{block.payload.caption}</figcaption>}
    </figure>;
  }
  return <section className="space-y-2">
    <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="rounded-lg border px-4 py-2">{open ? 'Close PDF' : 'Open PDF'}</button>
    {block.payload.caption && <p className="text-sm text-slate-500">{block.payload.caption}</p>}
    {open && <MobileReadingFrame title={block.payload.caption || 'Lesson PDF'} onClose={() => setOpen(false)}>
      <ResourceRenderer readingMode title={block.payload.caption || 'Lesson PDF'} fileUrl={block.payload.url} fileType="pdf"
      sourceType={block.payload.url.startsWith('r2://') ? 'R2' : 'EXTERNAL'} cacheScope={cacheScope} />
    </MobileReadingFrame>}
  </section>;
}

export function LessonContentBlocks({ blocks, cacheScope }: { blocks: LessonBlock[]; cacheScope?: string }) {
  return <section className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
    {blocks.map(block => block.type === 'TEXT'
      ? <FormattedLessonText key={block.key} text={block.payload.text} />
      : <MediaBlock key={block.key} block={block} cacheScope={cacheScope} />)}
  </section>;
}
