import { Upload, Check, AlertCircle, X } from 'lucide-react';
import { useState } from 'react';

interface FileUploadProps {
  label: string;
  value: File | null;
  onChange: (file: File | null) => void;
  required?: boolean;
  accept?: string;
}

export default function FileUpload({ label, value, onChange, required = false, accept = "image/*,.pdf" }: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      onChange(files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      onChange(files[0]);
    }
  };

  const hasFile = value !== null;

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div
        onDrop={handleDrop}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        className={`relative border-2 border-dashed rounded-lg p-6 text-center transition-all ${
          isDragging
            ? 'border-blue-500 bg-blue-50'
            : hasFile
            ? 'border-green-500 bg-green-50'
            : 'border-gray-300 bg-gray-50 hover:border-gray-400'
        }`}
      >
        {hasFile ? (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-green-700">
              <Check size={20} />
              <span className="text-sm font-medium">{value.name}</span>
            </div>
            <button
              onClick={(e) => {
                e.preventDefault();
                onChange(null);
              }}
              className="text-red-500 hover:text-red-700"
            >
              <X size={20} />
            </button>
          </div>
        ) : (
          <>
            <Upload className="mx-auto text-gray-400 mb-2" size={32} />
            <p className="text-sm text-gray-600 mb-2">
              Drag and drop your file here or
            </p>
            <label className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700 transition-colors">
              Choose File
              <input
                type="file"
                onChange={handleFileChange}
                accept={accept}
                className="hidden"
              />
            </label>
            <p className="text-xs text-gray-500 mt-2">PDF, JPG, PNG up to 5MB</p>
          </>
        )}
      </div>
    </div>
  );
}
