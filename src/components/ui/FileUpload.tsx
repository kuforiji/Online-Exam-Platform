import React, { useState, useRef } from 'react';
import { UploadCloud, FileText, X, CheckCircle2 } from 'lucide-react';
interface FileUploadProps {
  onFileSelect: (file: File) => void;
  accept?: string;
  label?: string;
}
export function FileUpload({
  onFileSelect,
  accept = '.pdf,.doc,.docx,.txt',
  label
}: FileUploadProps) {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };
  const handleFile = (file: File) => {
    setSelectedFile(file);
    onFileSelect(file);
  };
  const removeFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedFile(null);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };
  const triggerInput = () => {
    inputRef.current?.click();
  };
  return (
    <div className="w-full space-y-2">
      {label &&
      <span className="block text-sm font-medium text-slate-700">
          {label}
        </span>
      }

      {!selectedFile ?
      <div
        className={`
            relative flex flex-col items-center justify-center w-full h-48 rounded-xl border-2 border-dashed transition-all cursor-pointer
            ${dragActive ? 'border-blue-500 bg-blue-50' : 'border-slate-300 bg-slate-50 hover:bg-slate-100'}
          `}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={triggerInput}>

          <input
          ref={inputRef}
          type="file"
          className="hidden"
          accept={accept}
          onChange={handleChange} />


          <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-4">
            <div className="p-3 rounded-full bg-blue-100 text-blue-600 mb-3">
              <UploadCloud className="w-6 h-6" />
            </div>
            <p className="mb-1 text-sm font-medium text-slate-700">
              <span className="text-blue-600">Click to upload</span> or drag and
              drop
            </p>
            <p className="text-xs text-slate-500">
              PDF, DOC, DOCX or TXT (MAX. 10MB)
            </p>
          </div>
        </div> :

      <div className="flex items-center p-4 bg-white border border-slate-200 rounded-xl shadow-sm">
          <div className="p-2 bg-blue-100 text-blue-600 rounded-lg mr-3">
            <FileText className="w-6 h-6" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-slate-900 truncate">
              {selectedFile.name}
            </p>
            <p className="text-xs text-slate-500">
              {(selectedFile.size / 1024 / 1024).toFixed(2)} MB • Ready to
              upload
            </p>
          </div>
          <button
          onClick={removeFile}
          className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-full transition-colors">

            <X className="w-5 h-5" />
          </button>
        </div>
      }
    </div>);

}