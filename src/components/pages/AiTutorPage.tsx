import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Brain, MessageSquare, Send } from 'lucide-react';
import { cn } from '../../lib/utils';
import { MarkdownRenderer } from '../shared/MarkdownRenderer';
import { callGeminiAI, generateMathPrompt } from '../../services/gemini';
import Swal from 'sweetalert2';

interface AiTutorPageProps {
  apiKey: string;
  selectedModel: string;
  subjectName?: string;
  initialInput?: string;
  onNeedApiKey: () => void;
}

export function AiTutorPage({ apiKey, selectedModel, subjectName, initialInput, onNeedApiKey }: AiTutorPageProps) {
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; content: string }[]>([]);
  const [input, setInput] = useState(initialInput || '');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Set initial input when changed externally
  useEffect(() => {
    if (initialInput) setInput(initialInput);
  }, [initialInput]);

  const handleSubmit = async () => {
    if (!input.trim()) return;
    if (!apiKey) {
      Swal.fire('Thiếu API Key', 'Vui lòng nhập API Key trong phần cài đặt để sử dụng AI.', 'error');
      onNeedApiKey();
      return;
    }

    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput('');
    setIsLoading(true);

    try {
      const prompt = generateMathPrompt(subjectName || "Toán học", userMsg);
      const response = await callGeminiAI(prompt, apiKey, selectedModel);
      if (response) {
        setMessages(prev => [...prev, { role: 'ai', content: response }]);
      }
    } catch (error: any) {
      Swal.fire('Lỗi AI', error.message || 'Không thể kết nối với Gemini AI', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div 
      key="ai-tutor"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="h-[calc(100vh-12rem)] flex flex-col bg-white dark:bg-slate-800 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-700 overflow-hidden"
    >
      {/* Header */}
      <div className="p-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-700/50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 math-gradient rounded-full flex items-center justify-center text-white">
            <Brain className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 dark:text-slate-100">Gia sư AI Thông Minh</h3>
            <p className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Đang trực tuyến • {selectedModel}
            </p>
          </div>
        </div>
        <button 
          onClick={() => setMessages([])}
          className="text-xs text-slate-500 dark:text-slate-400 hover:text-red-500 dark:hover:text-red-400 font-medium"
        >
          Xóa hội thoại
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center p-8">
            <div className="w-20 h-20 bg-blue-50 dark:bg-blue-900/30 rounded-full flex items-center justify-center mb-4">
              <MessageSquare className="w-10 h-10 text-blue-400" />
            </div>
            <h4 className="font-bold text-slate-800 dark:text-slate-100 mb-2">Chào bạn, mình là Gia sư AI!</h4>
            <p className="text-slate-500 dark:text-slate-400 text-sm max-w-xs">
              Bạn có thể hỏi mình bất kỳ câu hỏi Toán học nào. Mình sẽ hướng dẫn bạn từng bước một.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {['Cách tính diện tích hình tam giác?', 'Số nguyên tố là gì?', 'Giải bài toán đếm gùi ngô'].map(q => (
                <button 
                  key={q}
                  onClick={() => setInput(q)}
                  className="px-3 py-1.5 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 rounded-full text-xs transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}
        {messages.map((msg, idx) => (
          <div key={idx} className={cn("flex", msg.role === 'user' ? "justify-end" : "justify-start")}>
            <div className={cn(
              "max-w-[85%] p-4 rounded-2xl shadow-sm",
              msg.role === 'user' 
                ? "bg-blue-600 text-white rounded-tr-none" 
                : "bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-100 rounded-tl-none"
            )}>
              {msg.role === 'ai' ? (
                <MarkdownRenderer content={msg.content} />
              ) : (
                msg.content
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-slate-100 dark:bg-slate-700 p-4 rounded-2xl rounded-tl-none flex gap-1">
              <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" />
              <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]" />
              <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-slate-100 dark:border-slate-700">
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}
          className="flex gap-2"
        >
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Nhập câu hỏi của bạn..."
            className="flex-1 px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-slate-800 dark:text-slate-100"
          />
          <button 
            type="submit"
            disabled={isLoading || !input.trim()}
            className="p-3 math-gradient text-white rounded-xl shadow-lg hover:scale-105 transition-transform disabled:opacity-50 disabled:scale-100"
          >
            <Send className="w-6 h-6" />
          </button>
        </form>
      </div>
    </motion.div>
  );
}
