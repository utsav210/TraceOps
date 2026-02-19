import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useState, useRef } from 'react';

const UploadZone = ({ onFilesSelected }) => {
  const { t } = useTranslation();
  const [files, setFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    handleFiles(droppedFiles);
  };

  const handleFileInput = (e) => {
    const selectedFiles = Array.from(e.target.files);
    handleFiles(selectedFiles);
  };

  const handleFiles = (newFiles) => {
    const validFiles = newFiles.filter((file) => {
      const maxSize = 100 * 1024 * 1024; // 100MB
      return file.size <= maxSize;
    });
    setFiles((prev) => {
      const updated = [...prev, ...validFiles];
      if (onFilesSelected) onFilesSelected(updated);
      return updated;
    });
  };

  const removeFile = (index) => {
    const newFiles = files.filter((_, i) => i !== index);
    setFiles(newFiles);
    if (onFilesSelected) {
      onFilesSelected(newFiles);
    }
  };

  return (
    <div className="space-y-6">
      <div className="glass-panel p-8">
        <h2 className="font-heading text-2xl mb-6 text-primary">{t('dashboard.upload.title')}</h2>
        
        <motion.div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          whileHover={{ scale: 1.01 }}
          className={`border-2 border-dashed rounded-lg p-12 text-center transition-all ${
            isDragging ? 'border-primary bg-primary/10' : 'border-primary/30'
          }`}
        >
          <div className="text-6xl mb-4">📁</div>
          <p className="text-xl mb-2 text-gray-700">{t('dashboard.upload.dragDrop')}</p>
          <p className="text-sm text-gray-600 mb-4">{t('dashboard.upload.supported')}</p>
          <p className="text-xs text-gray-500 mb-6">{t('dashboard.upload.maxSize')}</p>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="btn-primary"
          >
            Browse Files
          </button>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="audio/*,video/*,.pdf,image/*"
            onChange={handleFileInput}
            className="hidden"
          />
        </motion.div>

        {files.length > 0 && (
          <div className="mt-6 space-y-3">
            {files.map((file, index) => (
              <div
                key={index}
                className="glass-panel p-4 flex items-center justify-between"
              >
                <div className="flex items-center space-x-4">
                  <span className="text-2xl">
                    {file.type.startsWith('audio/') ? '🎵' :
                     file.type.startsWith('video/') ? '🎬' :
                     file.type === 'application/pdf' ? '📄' : '🖼️'}
                  </span>
                  <div>
                    <p className="text-gray-800 font-medium">{file.name}</p>
                    <p className="text-sm text-gray-600">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => removeFile(index)}
                  className="text-danger hover:text-danger/70 transition-colors"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="mt-6 flex flex-wrap gap-3">
          {['🎵 AUDIO', '🎬 VIDEO', '📄 PDF', '🖼 IMG'].map((type) => (
            <div
              key={type}
              className="px-4 py-2 bg-primary/10 border border-primary/30 rounded-lg text-sm text-primary"
            >
              {type}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UploadZone;
