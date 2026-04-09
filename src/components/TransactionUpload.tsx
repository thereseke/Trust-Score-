import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, CheckCircle2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';

interface TransactionUploadProps {
  onUpload: (csvText: string) => void;
}

export function TransactionUpload({ onUpload }: TransactionUploadProps) {
  const { t } = useTranslation();
  const [file, setFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles[0]) {
      setFile(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'text/csv': ['.csv'] },
    multiple: false
  } as any);

  const handleAnalyze = async () => {
    if (!file) return;
    setIsAnalyzing(true);
    const text = await file.text();
    // Simulate processing delay
    setTimeout(() => {
      onUpload(text);
      setIsAnalyzing(false);
    }, 2000);
  };

  return (
    <div className="p-6">
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center transition-all cursor-pointer ${
          isDragActive ? 'border-[#52B788] bg-[#52B788]/5' : 'border-gray-200 hover:border-[#52B788]'
        }`}
      >
        <input {...getInputProps()} />
        <div className="w-16 h-16 bg-[#52B788]/10 rounded-full flex items-center justify-center mb-4">
          <Upload className="text-[#1B4332]" size={32} />
        </div>
        <p className="text-[#1B4332] font-semibold text-center">{t('upload_cta')}</p>
        <p className="text-gray-400 text-sm mt-2">M-Pesa, Wave, Orange Money CSV</p>
      </div>

      <AnimatePresence>
        {file && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="mt-6 p-4 bg-white rounded-xl border border-gray-100 shadow-sm flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <FileText className="text-[#52B788]" />
              <div>
                <p className="text-sm font-medium text-gray-700">{file.name}</p>
                <p className="text-xs text-gray-400">{(file.size / 1024).toFixed(1)} KB</p>
              </div>
            </div>
            <CheckCircle2 className="text-[#52B788]" size={20} />
          </motion.div>
        )}
      </AnimatePresence>

      {file && (
        <button
          onClick={handleAnalyze}
          disabled={isAnalyzing}
          className={`w-full mt-8 py-4 rounded-xl font-bold text-white transition-all shadow-lg ${
            isAnalyzing ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#1B4332] hover:bg-[#1B4332]/90 active:scale-95'
          }`}
        >
          {isAnalyzing ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Analyzing...</span>
            </div>
          ) : (
            t('analyze')
          )}
        </button>
      )}
    </div>
  );
}
