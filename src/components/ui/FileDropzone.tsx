import { useRef, useState, type DragEvent } from 'react';
import { AlertCircle, FileText, Trash2, UploadCloud } from 'lucide-react';
import { cn } from '../../utils/cn';

interface FileDropzoneProps {
  label?: string;
  helperText?: string;
  selectedFile: File | null;
  onFileSelect: (file: File | null) => void;
  maxSizeMB?: number;
  externalError?: string;
}

const ACCEPTED_EXTENSIONS = ['.pdf', '.docx'];
const ACCEPTED_MIME_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/**
 * Reusable drag-and-drop resume upload component.
 * Validates PDF/DOCX file type and file size locally (no backend upload).
 */
export function FileDropzone({
  label = 'Upload Resume (PDF or DOCX)',
  helperText = 'Drag and drop your resume here, or click to browse. Max size: 5 MB.',
  selectedFile,
  onFileSelect,
  maxSizeMB = 5,
  externalError,
}: FileDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const errorMessage = localError || externalError;

  const validateAndSetFile = (file: File | undefined) => {
    if (!file) return;
    setLocalError(null);

    const fileNameLower = file.name.toLowerCase();
    const hasValidExtension = ACCEPTED_EXTENSIONS.some((ext) =>
      fileNameLower.endsWith(ext)
    );
    const hasValidMime =
      file.type === '' || ACCEPTED_MIME_TYPES.includes(file.type);

    if (!hasValidExtension || !hasValidMime) {
      setLocalError('Invalid file type. Please upload a PDF (.pdf) or Word (.docx) file.');
      onFileSelect(null);
      return;
    }

    const maxBytes = maxSizeMB * 1024 * 1024;
    if (file.size > maxBytes) {
      setLocalError(
        `File is too large (${formatFileSize(file.size)}). Maximum allowed size is ${maxSizeMB} MB.`
      );
      onFileSelect(null);
      return;
    }

    onFileSelect(file);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    validateAndSetFile(file);
  };

  const handleRemove = () => {
    setLocalError(null);
    onFileSelect(null);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  return (
    <div className="w-full space-y-2">
      {label && (
        <label className="block text-sm font-medium text-navy-900">{label}</label>
      )}

      {!selectedFile ? (
        <div
          role="button"
          tabIndex={0}
          onClick={() => inputRef.current?.click()}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={cn(
            'flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-8 text-center transition-all duration-150',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2',
            isDragging
              ? 'border-violet-600 bg-violet-50/70'
              : errorMessage
              ? 'border-red-400 bg-red-50/40 hover:border-red-500'
              : 'border-slate-300 bg-surface-bg hover:border-violet-500 hover:bg-violet-50/30'
          )}
        >
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-cyan-400">
            <UploadCloud className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="text-sm font-semibold text-navy-900">
            Drop your resume here, or{' '}
            <span className="text-violet-600 underline underline-offset-2">
              browse files
            </span>
          </p>
          <p className="mt-1 text-xs text-slate-500">{helperText}</p>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/60 px-4 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
              <FileText className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-navy-900">
                {selectedFile.name}
              </p>
              <p className="font-mono text-xs text-slate-600">
                {formatFileSize(selectedFile.size)} · Ready (Local Preview)
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleRemove}
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-red-600 transition-colors hover:bg-red-100/70 cursor-pointer"
            aria-label="Remove selected file"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Remove</span>
          </button>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        className="hidden"
        onChange={(e) => validateAndSetFile(e.target.files?.[0])}
      />

      {errorMessage && (
        <p className="flex items-center gap-1.5 text-xs font-medium text-red-600">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{errorMessage}</span>
        </p>
      )}
    </div>
  );
}
