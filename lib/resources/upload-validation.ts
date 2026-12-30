export type UploadValidationInput = {
  fileName: unknown;
  fileSize: unknown;
  mimeType: unknown;
  resourceType: unknown;
};

const FILE_CONFIG: Record<string, { extensions: readonly string[]; mimePrefixes?: readonly string[]; maxBytes: number }> = {
  video: { extensions: ['mp4', 'webm', 'ogg', 'mov', 'm4v', 'mkv'], mimePrefixes: ['video/'], maxBytes: 1024 * 1024 * 1024 },
  document: { extensions: ['pdf', 'pptx', 'ppt', 'key', 'doc', 'docx'], mimePrefixes: ['application/pdf', 'application/vnd', 'application/msword'], maxBytes: 500 * 1024 * 1024 },
  slide: { extensions: ['pdf', 'pptx', 'ppt', 'key'], mimePrefixes: ['application/pdf', 'application/vnd', 'application/msword'], maxBytes: 500 * 1024 * 1024 },
  file: { extensions: ['csv', 'json', 'xlsx', 'xls', 'zip', 'tar', 'gz', 'txt', 'tsv', 'parquet', 'png', 'jpg', 'jpeg', 'webp', 'pdf', 'mp4', 'webm', 'pptx'], maxBytes: 500 * 1024 * 1024 },
  dataset: { extensions: ['csv', 'xlsx', 'xls', 'zip', 'json', 'pdf', 'pbix', 'ipynb', 'txt', 'parquet'], mimePrefixes: ['text/', 'application/'], maxBytes: 4 * 1024 * 1024 },
};

const IMAGE_MIME_BY_EXTENSION: Record<string, string> = {
  png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp',
};

export function validateResourceUpload(input: UploadValidationInput): { error?: string; extension?: string; category?: string; mimeType?: string } {
  if (typeof input.fileName !== 'string' || !input.fileName.trim()) return { error: 'fileName is required.' };
  const fileName = input.fileName.split(/[/\\]/).pop() || '';
  const extension = fileName.split('.').pop()?.toLowerCase() || '';
  if (!extension || !fileName.includes('.')) return { error: 'Uploaded file must have a valid extension.' };

  const category = (typeof input.resourceType === 'string' ? input.resourceType : 'file').toLowerCase();
  const config = FILE_CONFIG[category] || FILE_CONFIG.file;
  if (!config.extensions.includes(extension)) {
    return { error: `Invalid file extension '.${extension}' for ${category} resource. Allowed extensions: ${config.extensions.map(e => `.${e}`).join(', ')}` };
  }

  const rawMime = typeof input.mimeType === 'string' ? input.mimeType.trim().toLowerCase() : '';
  const imageMime = IMAGE_MIME_BY_EXTENSION[extension];
  if (imageMime && rawMime && rawMime !== 'application/octet-stream' && rawMime !== imageMime) {
    return { error: `File extension '.${extension}' must use the ${imageMime} content type.` };
  }
  if (config.mimePrefixes && rawMime && rawMime !== 'application/octet-stream' &&
      !config.mimePrefixes.some(allowed => rawMime.startsWith(allowed))) {
    return { error: `Content type '${rawMime}' is not allowed for ${category} resources.` };
  }

  if (input.fileSize !== undefined && input.fileSize !== null && input.fileSize !== '') {
    if (typeof input.fileSize !== 'number' || !Number.isFinite(input.fileSize) || input.fileSize <= 0) {
      return { error: 'File size must be greater than 0 bytes.' };
    }
    if (input.fileSize > config.maxBytes) {
      const maxMB = Math.round(config.maxBytes / (1024 * 1024));
      const maxDisplay = maxMB >= 1024 ? `${maxMB / 1024} GB` : `${maxMB} MB`;
      return { error: `File size exceeds maximum allowed limit of ${maxDisplay}.` };
    }
  }

  return { extension, category, mimeType: imageMime || (rawMime && rawMime !== 'application/octet-stream' ? rawMime : undefined) };
}
