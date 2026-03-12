import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Zap, Trophy, BookOpen } from 'lucide-react';
import { SubjectCard } from '../ui/SubjectCard';
import { AppData, Subject } from '../../types';

interface HomePageProps {
  data: AppData;
  getIcon: (name: string) => React.ReactNode;
  onSelectSubject: (subject: Subject) => void;
  onNavigate: (tab: string) => void;
}

const DAILY_TIPS = [
  '"Hãy tưởng tượng các con số là những hạt ngô. Khi cộng thêm là ta bỏ thêm vào gùi, khi trừ đi là ta lấy ra để nấu mèn mén."',
  '"Hình tam giác giống như mái nhà sàn, hình chữ nhật giống ruộng bậc thang – toán học ở quanh ta!"',
  '"Mỗi ngày giải thêm 3 bài, kiến thức sẽ vững như cây sa mu trên đỉnh núi."',
  '"Sai là để học. Đừng ngại thử lại – ngay cả con thác nước cũng phải tìm đường mãi mới đổ xuống được!"',
];

export function HomePage({ data, getIcon, onSelectSubject, onNavigate }: HomePageProps) {
  const tip = DAILY_TIPS[new Date().getDate() % DAILY_TIPS.length];
  const recentSession = data.sessions[0];
  const recentSubject = recentSession ? data.subjects.find(s => s.id === recentSession.subjectId) : null;

  return (
    <motion.div 
      key="home"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8"
    >
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl math-gradient p-8 md:p-12 text-white shadow-2xl">
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 leading-tight">
            Học Toán Thật Vui, <br />Vươn Tới Đỉnh Cao!
          </h2>
          <p className="text-blue-50 text-lg mb-8 opacity-90">
            Cùng khám phá thế giới toán học qua những ví dụ gần gũi như ruộng bậc thang, gùi ngô và chợ phiên vùng cao.
          </p>
          <button 
            onClick={() => onNavigate('learn')}
            className="bg-white text-blue-600 px-8 py-3 rounded-full font-bold shadow-lg hover:bg-blue-50 transition-all flex items-center gap-2 group"
          >
            Bắt đầu ngay
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      </section>

      {/* Subjects Grid */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Chủ đề học tập</h3>
          <button onClick={() => onNavigate('learn')} className="text-blue-600 dark:text-blue-400 font-medium hover:underline">Xem tất cả</button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.subjects.map(subject => (
            <SubjectCard 
              key={subject.id} 
              subject={subject} 
              icon={getIcon(subject.icon)}
              onClick={() => onSelectSubject(subject)}
            />
          ))}
        </div>
      </section>

      {/* Info Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-lg">
              <Zap className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-slate-800 dark:text-slate-100">Mẹo học tập hôm nay</h4>
          </div>
          <p className="text-slate-600 dark:text-slate-400 italic">{tip}</p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg">
              <Trophy className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-slate-800 dark:text-slate-100">Hoạt động gần đây</h4>
          </div>
          {recentSession && recentSubject ? (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                  <BookOpen className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{recentSubject.name}</span>
              </div>
              <span className="text-sm font-bold text-blue-600 dark:text-blue-400">{recentSession.score}/10 điểm</span>
            </div>
          ) : (
            <p className="text-slate-500 dark:text-slate-400 text-sm">Chưa có hoạt động nào. Hãy bắt đầu học ngay!</p>
          )}
        </div>
      </section>

      {/* Badges Preview */}
      {data.progress.badges.length > 0 && (
        <section className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
          <h4 className="font-bold text-slate-800 dark:text-slate-100 mb-4">🏆 Huy hiệu đã đạt</h4>
          <div className="flex flex-wrap gap-3">
            {data.progress.badges.map(badge => (
              <div key={badge.id} className="flex items-center gap-2 px-3 py-2 bg-yellow-50 dark:bg-yellow-900/20 rounded-full border border-yellow-200 dark:border-yellow-800">
                <span className="text-xl">{badge.icon}</span>
                <span className="text-sm font-bold text-yellow-800 dark:text-yellow-300">{badge.name}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </motion.div>
  );
}
