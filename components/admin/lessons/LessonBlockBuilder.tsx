'use client';

import { useActionState, useRef, useState } from 'react';
import { saveLessonBlocks, type BlockSaveState } from '@/lib/lessons/block-actions';
import type { LessonBlock } from '@/lib/lessons/content-blocks';
import { uploadFileDirectToR2, uploadLessonImage } from '@/lib/resources/r2-uploader';
import { prepareLessonImage } from '@/lib/lessons/prepare-image';
import { LessonContentBlocks, FormattedLessonText } from '@/components/lessons/LessonContentBlocks';

type EditableBlock = LessonBlock;
const input = 'w-full rounded-lg border border-slate-300 px-3 py-2 text-sm';
const button = 'rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold hover:bg-slate-50';
const initial: BlockSaveState = {};

function newBlock(type: LessonBlock['type']): EditableBlock {
  const key = crypto.randomUUID();
  if (type === 'TEXT') return { key, type, payload: { text: '' } };
  if (type === 'IMAGE') return { key, type, payload: { url: '', alt: '', caption: '', width: 'medium' } };
  if (type === 'VIDEO') return { key, type, payload: { url: '', caption: '' } };
  return { key, type, payload: { url: '', caption: '' } };
}

function TextEditor({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [preview, setPreview] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  function insert(before: string, after: string) {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart, end = el.selectionEnd;
    onChange(value.slice(0, start) + before + value.slice(start, end) + after + value.slice(end));
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(start + before.length, end + before.length); });
  }
  return <div data-text-editor className="space-y-2">
    <div className="flex flex-wrap gap-1">
      {[['Heading', '# ', ''], ['Subheading', '## ', ''], ['Bold', '**', '**'], ['Italic', '*', '*'],
        ['Bullets', '- ', ''], ['Numbered', '1. ', ''], ['Quote', '> ', ''], ['Note', '> [!NOTE] ', ''],
        ['Link', '[', '](https://example.com)'], ['Table', '| Column | Column |\n| --- | --- |\n| ', ' | Value |']].map(([label, a, b]) =>
        <button key={label} type="button" className={button} onMouseDown={e => e.preventDefault()} onClick={() => insert(a, b)}>{label}</button>)}
      <button type="button" className={button} onClick={() => setPreview(!preview)}>{preview ? 'Edit' : 'Preview text'}</button>
    </div>
    {preview ? <FormattedLessonText text={value} /> : <textarea ref={textareaRef} aria-label="Lesson text" className={input} rows={8} value={value} onChange={e => onChange(e.target.value)} />}
  </div>;
}

export function LessonBlockBuilder({ courseId, lessonId, expectedUpdatedAt, initialBlocks, resources }: {
  courseId: string; lessonId: string; expectedUpdatedAt: string; initialBlocks: LessonBlock[];
  resources: { id: string; name: string; fileUrl: string; fileType: string; isActive: boolean }[];
}) {
  const [blocks, setBlocks] = useState<EditableBlock[]>(initialBlocks);
  const [preview, setPreview] = useState(false);
  const [mediaPreviewKey, setMediaPreviewKey] = useState<string | null>(null);
  const [uploading, setUploading] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [state, action, pending] = useActionState(saveLessonBlocks.bind(null, courseId, lessonId), initial);
  function replace(key: string, next: EditableBlock) { setBlocks(old => old.map(b => b.key === key ? next : b)); }
  function updateMedia(key: string, patch: Record<string, string>) {
    setBlocks(old => old.map(b => b.key === key && b.type !== 'TEXT'
      ? { ...b, payload: { ...b.payload, ...patch } } as EditableBlock : b));
  }
  function move(index: number, offset: number) {
    setBlocks(old => {
      const next = [...old], target = index + offset;
      if (target < 0 || target >= next.length) return old;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }
  async function upload(block: Exclude<LessonBlock, { type: 'TEXT' }>, file?: File) {
    if (!file) return;
    setError(''); setUploading(block.key); setProgress(0);
    try {
      const prepared = block.type === 'IMAGE' ? await prepareLessonImage(file) : file;
      const resourceType = block.type === 'PDF' ? 'DOCUMENT' : block.type === 'VIDEO' ? 'VIDEO' : 'FILE';
      const uploadFile = block.type === 'IMAGE' ? uploadLessonImage : uploadFileDirectToR2;
      const result = await uploadFile({ file: prepared, courseId, lessonId, resourceType, onProgress: setProgress });
      updateMedia(block.key, { url: result.fileUrl });
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : '';
      setError(message.includes('1 GB maximum') ? 'File exceeds the 1 GB upload limit.'
        : message.includes('timed out') ? 'Upload timed out. Please retry.'
        : message.includes('(403)') || message.includes('expired') ? 'Upload authorization expired or was rejected. Please retry.'
        : message.includes('(413)') ? 'The file is too large to upload.'
        : message.includes('browser could not read') ? 'Could not reach storage. Check your connection and retry.'
        : 'Upload failed. Please retry or contact your administrator.');
    }
    finally { setUploading(null); }
  }
  return <form action={action} className="space-y-4 rounded-2xl border bg-white p-4 sm:p-6">
    <h3 className="text-xl font-bold">Multimedia lesson builder</h3>
    <p className="text-sm text-slate-600">Arrange blocks in learning order. Draft changes stay separate until published.</p>
    <input type="hidden" name="blocks" value={JSON.stringify(blocks)} />
    <input type="hidden" name="expectedUpdatedAt" value={state.updatedAt || expectedUpdatedAt} />
    <div className="flex flex-wrap gap-2">
      {(['TEXT', 'IMAGE', 'VIDEO', 'PDF'] as const).map(type => <button key={type} type="button" className={button} onClick={() => setBlocks(old => [...old, newBlock(type)])}>Add {type.toLowerCase()}</button>)}
      <button type="button" className={button} onClick={() => setPreview(!preview)}>{preview ? 'Return to editor' : 'Preview lesson'}</button>
    </div>
    {preview && <LessonContentBlocks blocks={blocks} />}
    {!preview && blocks.map((block, index) => <section key={block.key} className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="font-bold">{index + 1}. {block.type}</h4>
        <div className="flex flex-wrap gap-1">
          <button type="button" className={button} disabled={!index} onClick={() => move(index, -1)}>Move up</button>
          <button type="button" className={button} disabled={index === blocks.length - 1} onClick={() => move(index, 1)}>Move down</button>
          <button type="button" className={button} onClick={() => {
            if (window.confirm(`Delete this ${block.type.toLowerCase()} block?`)) {
              setBlocks(old => old.filter(b => b.key !== block.key));
              if (mediaPreviewKey === block.key) setMediaPreviewKey(null);
            }
          }}>Delete</button>
        </div>
      </div>
      {block.type === 'TEXT' ? <TextEditor value={block.payload.text} onChange={text => replace(block.key, { ...block, payload: { text } })} /> : <>
        <label className="block text-sm">Media URL
          <input className={input} value={block.payload.url} onChange={e => updateMedia(block.key, { url: e.target.value })} />
        </label>
        {(block.type === 'IMAGE' || block.type === 'PDF' || block.type === 'VIDEO') && <label className="block text-sm">Upload {block.type.toLowerCase()}
          <input type="file" accept={block.type === 'IMAGE' ? 'image/png,image/jpeg,image/webp' : block.type === 'PDF' ? 'application/pdf' : 'video/mp4,video/webm,video/ogg,video/x-m4v'} disabled={!!uploading} onChange={e => { const file = e.target.files?.[0]; e.target.value = ''; void upload(block, file); }} className="block mt-1" />
        </label>}
        {block.type === 'PDF' && <label className="block text-sm">Existing PDF
          <select className={input} value={block.payload.url} onChange={e => updateMedia(block.key, { url: e.target.value })}>
            <option value="">Choose a PDF</option>
            {resources.filter(r => r.isActive && /pdf/i.test(r.fileType + r.fileUrl)).map(r => <option key={r.id} value={r.fileUrl}>{r.name}</option>)}
          </select>
        </label>}
        {block.type === 'PDF' && block.payload.url.startsWith('r2://') && resources.some(r => r.fileUrl === block.payload.url && !r.isActive) &&
          <p role="status" className="text-sm text-amber-800">This PDF resource is inactive. Reactivate it in Lesson Resources before publishing this block.</p>}
        {block.type === 'IMAGE' && <>
          <label className="block text-sm">Alternative text<input className={input} value={block.payload.alt} onChange={e => replace(block.key, { ...block, payload: { ...block.payload, alt: e.target.value } })} /></label>
          <label className="block text-sm">Width<select className={input} value={block.payload.width} onChange={e => replace(block.key, { ...block, payload: { ...block.payload, width: e.target.value as 'small' | 'medium' | 'full' } })}>
            <option value="small">Small</option><option value="medium">Medium</option><option value="full">Full width</option>
          </select></label>
        </>}
        <label className="block text-sm">Caption<input className={input} value={block.payload.caption} onChange={e => updateMedia(block.key, { caption: e.target.value })} /></label>
        {block.payload.url && <>
          <button type="button" className={button} onClick={() => setMediaPreviewKey(mediaPreviewKey === block.key ? null : block.key)}>
            {mediaPreviewKey === block.key ? 'Close media preview' : 'Preview media'}
          </button>
          {mediaPreviewKey === block.key && <LessonContentBlocks blocks={[block]} />}
        </>}
      </>}
    </section>)}
    {uploading && <p role="status">Uploading {progress}%</p>}
    {error && <p role="alert" className="text-red-700">{error}</p>}
    {state.message && <p role="status">{state.message}</p>}
    <div className="flex gap-2">
      <button name="intent" value="draft" disabled={pending || !!uploading} className={button}>Save draft</button>
      <button name="intent" value="publish" disabled={pending || !!uploading} className="rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white">Publish blocks</button>
    </div>
  </form>;
}
