import React from 'react';
import { ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Subject } from '../../types';

interface SubjectCardProps {
  subject: Subject;
  icon: React.ReactNode;
  onClick: () => void;
}

export function SubjectCard({ subject, icon, onClick }: SubjectCardProps) {
  return (
    <motion.button
      whileHover={{ y: -5 }}
      onClick={onClick}
      className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 text-left group hover:shadow-xl transition-all"
    >
      <div className="w-14 h-14 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h4 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">{subject.name}</h4>
      <p className="text-slate-500 dark:text-slate-400 text-sm mb-4 line-clamp-2">{subject.description}</p>
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">{subject.questionsCount} câu hỏi</span>
        <div className="w-8 h-8 rounded-full bg-slate-50 dark:bg-slate-700 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
          <ChevronRight className="w-5 h-5" />
        </div>
      </div>
    </motion.button>
  );
}
