import React from 'react';
import { motion } from 'motion/react';
import { Clock, CheckCircle2 } from 'lucide-react';
import { cn } from '../../lib/utils';
import { MarkdownRenderer } from '../shared/MarkdownRenderer';
import { AppData, Subject } from '../../types';
import Swal from 'sweetalert2';

interface TestPageProps {
  data: AppData;
  selectedSubject: Subject;
  currentQuestionIndex: number;
  userAnswers: Record<string, string>;
  timeLeft: number;
  soundEnabled: boolean;
  onSelectAnswer: (questionId: string, answer: string) => void;
  onPrevQuestion: () => void;
  onNextQuestion: () => void;
  onFinish: () => void;
}

export function TestPage({
  data, selectedSubject, currentQuestionIndex, userAnswers,
  timeLeft, soundEnabled, onSelectAnswer, onPrevQuestion, onNextQuestion, onFinish
}: TestPageProps) {
  const questions = data.questions.filter(q => q.subjectId === selectedSubject.id);
  const currentQuestion = questions[currentQuestionIndex];

  if (!currentQuestion) return null;

  const handleFinishClick = () => {
    const unanswered = questions.filter(q => !userAnswers[q.id]).length;
    if (unanswered > 0) {
      Swal.fire({
        title: 'Xác nhận nộp bài?',
        html: `Bạn còn <b>${unanswered}</b> câu chưa trả lời. Bạn có chắc muốn nộp bài?`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Nộp bài',
        cancelButtonText: 'Tiếp tục làm',
        confirmButtonColor: '#3b82f6',
      }).then((result) => {
        if (result.isConfirmed) onFinish();
      });
    } else {
      onFinish();
    }
  };

  return (
    <motion.div 
      key="test"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-3xl mx-auto space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl flex items-center justify-center font-bold">
            {currentQuestionIndex + 1}
          </div>
          <div>
            <h4 className="font-bold text-slate-800 dark:text-slate-100">{selectedSubject.name}</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">Câu {currentQuestionIndex + 1} / {questions.length}</p>
          </div>
        </div>
        <div className={cn(
          "flex items-center gap-2 px-4 py-2 rounded-xl font-mono font-bold",
          timeLeft <= 60 ? "bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400 animate-pulse" : "bg-orange-50 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400"
        )}>
          <Clock className="w-5 h-5" />
          {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
        </div>
      </div>

      {/* Question progress dots */}
      <div className="flex gap-1.5 justify-center flex-wrap">
        {questions.map((q, idx) => (
          <div
            key={q.id}
            className={cn(
              "w-3 h-3 rounded-full transition-all",
              idx === currentQuestionIndex ? "bg-blue-600 scale-125" :
              userAnswers[q.id] ? "bg-green-500" : "bg-slate-200 dark:bg-slate-600"
            )}
          />
        ))}
      </div>

      {/* Question Card */}
      <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-700 min-h-[400px] flex flex-col">
        <div className="flex-1">
          <div className="text-xl font-medium text-slate-800 dark:text-slate-100 mb-8 leading-relaxed">
            <MarkdownRenderer content={currentQuestion.content} />
          </div>

          <div className="grid grid-cols-1 gap-4">
            {currentQuestion.options?.map((option, idx) => (
              <button
                key={idx}
                onClick={() => onSelectAnswer(currentQuestion.id, option)}
                className={cn(
                  "p-4 text-left rounded-2xl border-2 transition-all flex items-center justify-between group",
                  userAnswers[currentQuestion.id] === option
                    ? "border-blue-500 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 shadow-md"
                    : "border-slate-100 dark:border-slate-600 hover:border-slate-200 dark:hover:border-slate-500 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300"
                )}
              >
                <span className="font-medium">{option}</span>
                <div className={cn(
                  "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors",
                  userAnswers[currentQuestion.id] === option
                    ? "border-blue-500 bg-blue-500 text-white"
                    : "border-slate-200 dark:border-slate-500 group-hover:border-slate-300"
                )}>
                  {userAnswers[currentQuestion.id] === option && <CheckCircle2 className="w-4 h-4" />}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <button
            disabled={currentQuestionIndex === 0}
            onClick={onPrevQuestion}
            className="px-6 py-2 text-slate-600 dark:text-slate-400 font-bold disabled:opacity-30"
          >
            Quay lại
          </button>
          {currentQuestionIndex === questions.length - 1 ? (
            <button
              onClick={handleFinishClick}
              className="px-8 py-3 math-gradient text-white rounded-xl font-bold shadow-lg hover:scale-105 transition-transform"
            >
              Nộp bài
            </button>
          ) : (
            <button
              onClick={onNextQuestion}
              className="px-8 py-3 bg-slate-800 dark:bg-slate-600 text-white rounded-xl font-bold shadow-lg hover:bg-slate-700 dark:hover:bg-slate-500 transition-colors"
            >
              Tiếp theo
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
