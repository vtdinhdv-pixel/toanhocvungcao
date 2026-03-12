import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Trophy, Zap, History, Award } from 'lucide-react';
import { StatCard } from '../ui/StatCard';
import { AppData, ALL_BADGES } from '../../types';
import { getRankFromScore } from '../../lib/gamification';

interface DashboardPageProps {
  data: AppData;
}

export function DashboardPage({ data }: DashboardPageProps) {
  const { rank, emoji } = getRankFromScore(data.progress.averageScore, data.progress.totalAttempts);
  const unlockedBadgeIds = new Set(data.progress.badges.map(b => b.id));

  // Dynamic AI suggestions based on actual data
  const getSuggestions = () => {
    const suggestions: { text: string; color: string }[] = [];
    
    if (data.sessions.length === 0) {
      suggestions.push({ text: '"Hãy bắt đầu làm bài kiểm tra đầu tiên để mở khóa huy hiệu Ngôi Sao Mới! 🌟"', color: 'blue' });
    } else {
      // Find weak subjects
      const subjectScores: Record<string, { total: number; count: number }> = {};
      data.sessions.forEach(s => {
        if (!subjectScores[s.subjectId]) subjectScores[s.subjectId] = { total: 0, count: 0 };
        subjectScores[s.subjectId].total += s.score;
        subjectScores[s.subjectId].count += 1;
      });

      let weakestSubject = '';
      let weakestAvg = 10;
      let strongestSubject = '';
      let strongestAvg = 0;

      for (const [id, scores] of Object.entries(subjectScores)) {
        const avg = scores.total / scores.count;
        if (avg < weakestAvg) { weakestAvg = avg; weakestSubject = id; }
        if (avg > strongestAvg) { strongestAvg = avg; strongestSubject = id; }
      }

      const weakName = data.subjects.find(s => s.id === weakestSubject)?.name;
      const strongName = data.subjects.find(s => s.id === strongestSubject)?.name;

      if (strongName) {
        suggestions.push({ text: `"Bạn đang làm rất tốt phần <b>${strongName}</b>! Tiếp tục phát huy nhé! 💪"`, color: 'blue' });
      }
      if (weakName && weakestAvg < 7) {
        suggestions.push({ text: `"Hãy ôn tập thêm phần <b>${weakName}</b> để cải thiện điểm số. Gia sư AI sẵn sàng hỗ trợ bạn!"`, color: 'orange' });
      }

      // Untested subjects
      const untestedSubjects = data.subjects.filter(s => !subjectScores[s.id]);
      if (untestedSubjects.length > 0) {
        suggestions.push({ text: `"Bạn chưa thử sức với <b>${untestedSubjects[0].name}</b>. Hãy khám phá chủ đề mới nhé!"`, color: 'green' });
      }
    }

    return suggestions;
  };

  const suggestions = getSuggestions();

  return (
    <motion.div 
      key="dashboard"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          label="Tổng số bài làm" 
          value={data.progress.totalAttempts} 
          icon={<BookOpen className="w-6 h-6" />}
          color="blue"
        />
        <StatCard 
          label="Điểm trung bình" 
          value={`${data.progress.averageScore}/10`} 
          icon={<Trophy className="w-6 h-6" />}
          color="orange"
        />
        <StatCard 
          label="Chuỗi ngày học" 
          value={data.progress.streakDays} 
          icon={<Zap className="w-6 h-6" />}
          color="yellow"
        />
        <StatCard 
          label="Xếp hạng" 
          value={`${emoji} ${rank}`} 
          icon={<History className="w-6 h-6" />}
          color="slate"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Progress by subject */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700">
          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-6">Tiến độ theo môn học</h3>
          <div className="space-y-6">
            {data.subjects.map(subject => {
              const sessions = data.sessions.filter(s => s.subjectId === subject.id);
              const avg = sessions.length > 0 
                ? Math.round(sessions.reduce((acc, s) => acc + s.score, 0) / sessions.length * 10) / 10
                : 0;
              return (
                <div key={subject.id}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-slate-700 dark:text-slate-300">{subject.name}</span>
                    <span className="text-sm font-bold text-blue-600 dark:text-blue-400">{avg}/10</span>
                  </div>
                  <div className="h-2.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${avg * 10}%` }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* AI suggestions (dynamic!) */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700">
          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-6">Gợi ý từ AI</h3>
          <div className="space-y-4">
            {suggestions.map((s, idx) => {
              const bg = s.color === 'blue' ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-100 dark:border-blue-800' :
                         s.color === 'orange' ? 'bg-orange-50 dark:bg-orange-900/20 border-orange-100 dark:border-orange-800' :
                         'bg-green-50 dark:bg-green-900/20 border-green-100 dark:border-green-800';
              const text = s.color === 'blue' ? 'text-blue-800 dark:text-blue-300' :
                           s.color === 'orange' ? 'text-orange-800 dark:text-orange-300' :
                           'text-green-800 dark:text-green-300';
              return (
                <div key={idx} className={`p-4 rounded-2xl border ${bg}`}>
                  <p className={`text-sm ${text}`} dangerouslySetInnerHTML={{ __html: s.text }} />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Badges Section */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700">
        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-2">
          <Award className="w-6 h-6 text-yellow-500" />
          Bộ sưu tập huy hiệu
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ALL_BADGES.map(badge => {
            const unlocked = unlockedBadgeIds.has(badge.id);
            return (
              <div key={badge.id} className={`p-4 rounded-2xl border-2 transition-all ${
                unlocked 
                  ? 'border-yellow-300 dark:border-yellow-600 bg-yellow-50 dark:bg-yellow-900/20' 
                  : 'border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700/50 opacity-50'
              }`}>
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{badge.icon}</span>
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-slate-100">{badge.name}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{badge.description}</p>
                    {unlocked && (
                      <p className="text-xs text-green-600 dark:text-green-400 mt-1 font-medium">✓ Đã đạt được!</p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
