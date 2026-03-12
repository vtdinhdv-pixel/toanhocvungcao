import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Eye, EyeOff, Download, Upload, Sun, Moon } from 'lucide-react';
import Swal from 'sweetalert2';
import { cn } from '../../lib/utils';
import { AppData } from '../../types';
import { MODELS } from '../../services/gemini';

interface SettingsModalProps {
  show: boolean;
  onClose: () => void;
  data: AppData;
  setData: React.Dispatch<React.SetStateAction<AppData>>;
  onExport: () => void;
  onImport: (file: File) => Promise<boolean>;
}

export function SettingsModal({ show, onClose, data, setData, onExport, onImport }: SettingsModalProps) {
  const [showApiKey, setShowApiKey] = useState(false);

  const toggleTheme = () => {
    setData(prev => ({
      ...prev,
      settings: {
        ...prev.settings,
        theme: prev.settings.theme === 'light' ? 'dark' : 'light'
      }
    }));
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const success = await onImport(file);
    if (success) {
      Swal.fire('Thành công', 'Dữ liệu đã được nhập!', 'success');
    } else {
      Swal.fire('Lỗi', 'File không hợp lệ!', 'error');
    }
  };

  return (
    <AnimatePresence>
      {show && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-lg bg-white dark:bg-slate-800 rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">Cài đặt hệ thống</h3>
              <button onClick={onClose}>
                <X className="w-6 h-6 text-slate-400 dark:text-slate-500" />
              </button>
            </div>
            <div className="p-6 space-y-6">
              {/* Theme toggle */}
              <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/50 rounded-2xl">
                <div className="flex items-center gap-3">
                  {data.settings.theme === 'dark' ? <Moon className="w-5 h-5 text-blue-400" /> : <Sun className="w-5 h-5 text-orange-500" />}
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-slate-100">Giao diện</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {data.settings.theme === 'dark' ? 'Chế độ tối' : 'Chế độ sáng'}
                    </p>
                  </div>
                </div>
                <button 
                  onClick={toggleTheme}
                  className={cn(
                    "w-12 h-6 rounded-full transition-colors relative",
                    data.settings.theme === 'dark' ? "bg-blue-600" : "bg-slate-300"
                  )}
                >
                  <div className={cn(
                    "absolute top-1 w-4 h-4 bg-white rounded-full transition-transform",
                    data.settings.theme === 'dark' ? "left-7" : "left-1"
                  )} />
                </button>
              </div>

              {/* API Key */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Gemini API Key</label>
                <div className="relative">
                  <input 
                    type={showApiKey ? "text" : "password"}
                    value={data.settings.apiKey}
                    onChange={(e) => setData(prev => ({ ...prev, settings: { ...prev.settings, apiKey: e.target.value } }))}
                    placeholder="Nhập API Key của bạn..."
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 pr-12 text-slate-800 dark:text-slate-100"
                  />
                  <button 
                    onClick={() => setShowApiKey(!showApiKey)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                  >
                    {showApiKey ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Lấy API Key miễn phí tại <a href="https://aistudio.google.com/app/apikey" target="_blank" className="text-blue-600 dark:text-blue-400 underline">Google AI Studio</a>.
                </p>
              </div>

              {/* AI Model */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Mô hình AI</label>
                <select 
                  value={data.settings.selectedModel}
                  onChange={(e) => setData(prev => ({ ...prev, settings: { ...prev.settings, selectedModel: e.target.value } }))}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-100"
                >
                  {MODELS.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>

              {/* Auto Save */}
              <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/50 rounded-2xl">
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-100">Tự động lưu</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Lưu tiến độ học tập vào trình duyệt</p>
                </div>
                <button 
                  onClick={() => setData(prev => ({ ...prev, settings: { ...prev.settings, autoSave: !prev.settings.autoSave } }))}
                  className={cn(
                    "w-12 h-6 rounded-full transition-colors relative",
                    data.settings.autoSave ? "bg-blue-600" : "bg-slate-300"
                  )}
                >
                  <div className={cn(
                    "absolute top-1 w-4 h-4 bg-white rounded-full transition-transform",
                    data.settings.autoSave ? "left-7" : "left-1"
                  )} />
                </button>
              </div>

              {/* Sound */}
              <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/50 rounded-2xl">
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-100">Âm thanh</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Phát âm thanh khi đúng/sai</p>
                </div>
                <button 
                  onClick={() => setData(prev => ({ ...prev, settings: { ...prev.settings, soundEnabled: !prev.settings.soundEnabled } }))}
                  className={cn(
                    "w-12 h-6 rounded-full transition-colors relative",
                    data.settings.soundEnabled ? "bg-blue-600" : "bg-slate-300"
                  )}
                >
                  <div className={cn(
                    "absolute top-1 w-4 h-4 bg-white rounded-full transition-transform",
                    data.settings.soundEnabled ? "left-7" : "left-1"
                  )} />
                </button>
              </div>

              {/* Import/Export */}
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={onExport}
                  className="flex items-center justify-center gap-2 py-3 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-600 dark:text-slate-300 font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Xuất dữ liệu
                </button>
                <label className="flex items-center justify-center gap-2 py-3 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-600 dark:text-slate-300 font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer">
                  <Upload className="w-4 h-4" />
                  Nhập dữ liệu
                  <input type="file" className="hidden" accept=".json" onChange={handleImportFile} />
                </label>
              </div>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-700/50 border-t border-slate-100 dark:border-slate-700">
              <button 
                onClick={onClose}
                className="w-full py-3 math-gradient text-white rounded-xl font-bold shadow-lg"
              >
                Hoàn tất
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
