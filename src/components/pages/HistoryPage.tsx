import React from 'react';
import { motion } from 'motion/react';
import { History, BookOpen } from 'lucide-react';
import { cn } from '../../lib/utils';
import { AppData } from '../../types';

interface HistoryPageProps {
  data: AppData;
  onNavigate: (tab: string) => void;
}

export function HistoryPage({ data, onNavigate }: HistoryPageProps) {
  return (
    <motion.div 
      key="history"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Lịch sử học tập</h2>
      {data.sessions.length === 0 ? (
        <div className="bg-white dark:bg-slate-800 p-12 rounded-3xl text-center border border-dashed border-slate-300 dark:border-slate-600">
          <History className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
          <p className="text-slate-500 dark:text-slate-400">Bạn chưa có bài kiểm tra nào. Hãy bắt đầu học ngay!</p>
          <button 
            onClick={() => onNavigate('learn')}
            className="mt-4 text-blue-600 dark:text-blue-400 font-bold hover:underline"
          >
            Đến trang học tập
          </button>
        </div>
      ) : (
        <>
          {/* Mobile-friendly card list */}
          <div className="md:hidden space-y-4">
            {data.sessions.map(session => {
              const subject = data.subjects.find(s => s.id === session.subjectId);
              return (
                <div key={session.id} className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      <span className="font-bold text-slate-800 dark:text-slate-100">{subject?.name || 'N/A'}</span>
                    </div>
                    <span className={cn(
                      "font-bold text-lg",
                      session.score >= 8 ? "text-green-600 dark:text-green-400" :
                      session.score >= 5 ? "text-blue-600 dark:text-blue-400" : "text-red-600 dark:text-red-400"
                    )}>
                      {session.score}/10
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
                    <span>{new Date(session.date).toLocaleDateString('vi-VN')}</span>
                    <span>{session.correctAnswers}/{session.totalQuestions} đúng</span>
                    <span>{Math.floor(session.timeSpent / 60)}p {session.timeSpent % 60}s</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Desktop table */}
          <div className="hidden md:block bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-700 text-slate-500 dark:text-slate-400 text-sm uppercase tracking-wider">
                  <th className="px-6 py-4 font-bold">Môn học</th>
                  <th className="px-6 py-4 font-bold">Ngày</th>
                  <th className="px-6 py-4 font-bold">Số câu đúng</th>
                  <th className="px-6 py-4 font-bold">Điểm số</th>
                  <th className="px-6 py-4 font-bold">Thời gian</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {data.sessions.map(session => (
                  <tr key={session.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-800 dark:text-slate-100">
                      {data.subjects.find(s => s.id === session.subjectId)?.name || 'N/A'}
                    </td>
                    <td className="px-6 py-4 text-slate-500 dark:text-slate-400 text-sm">
                      {new Date(session.date).toLocaleDateString('vi-VN')}
                    </td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-300">
                      {session.correctAnswers} / {session.totalQuestions}
                    </td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "font-bold",
                        session.score >= 8 ? "text-green-600 dark:text-green-400" :
                        session.score >= 5 ? "text-blue-600 dark:text-blue-400" : "text-red-600 dark:text-red-400"
                      )}>
                        {session.score}/10
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-500 dark:text-slate-400 text-sm">
                      {Math.floor(session.timeSpent / 60)}p {session.timeSpent % 60}s
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </motion.div>
  );
}
