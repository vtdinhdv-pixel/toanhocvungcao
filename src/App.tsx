/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useCallback, useEffect } from 'react';
import { 
  BookOpen, Brain, Settings as SettingsIcon, History, LayoutDashboard, 
  MessageSquare, Zap, Menu, X, Hash, Triangle, Variable, BarChart, Trophy
} from 'lucide-react';
import { AnimatePresence } from 'motion/react';
import Swal from 'sweetalert2';

import { Subject, Session } from './types';
import { cn } from './lib/utils';
import { playCorrectSound, playWrongSound, playAchievementSound } from './lib/sounds';
import { checkAndUnlockBadges, updateStreak } from './lib/gamification';
import { useAppData } from './hooks/useAppData';
import { useTimer } from './hooks/useTimer';

import { NavItem, MobileNavItem } from './components/ui/NavItem';
import { SettingsModal } from './components/ui/SettingsModal';
import { HomePage } from './components/pages/HomePage';
import { LearnPage } from './components/pages/LearnPage';
import { TestPage } from './components/pages/TestPage';
import { HistoryPage } from './components/pages/HistoryPage';
import { DashboardPage } from './components/pages/DashboardPage';
import { AiTutorPage } from './components/pages/AiTutorPage';

type TabType = 'home' | 'learn' | 'test' | 'history' | 'dashboard' | 'ai-tutor';

export default function App() {
  const { data, setData, exportData, importData } = useAppData();
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [isTestActive, setIsTestActive] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [aiInitialInput, setAiInitialInput] = useState('');

  // Dark mode effect
  useEffect(() => {
    document.documentElement.classList.toggle('dark', data.settings.theme === 'dark');
  }, [data.settings.theme]);

  // Timer with proper cleanup
  const handleFinishTest = useCallback(() => {
    setIsTestActive(false);
    timer.stop();

    const questions = data.questions.filter(q => q.subjectId === selectedSubject?.id);
    let correctCount = 0;
    questions.forEach(q => {
      if (userAnswers[q.id] === q.correctAnswer) correctCount++;
    });

    const score = Math.round((correctCount / questions.length) * 10);

    // Play sound
    if (data.settings.soundEnabled) {
      if (score >= 5) playCorrectSound();
      else playWrongSound();
    }

    const newSession: Session = {
      id: Date.now().toString(),
      subjectId: selectedSubject?.id || '',
      score,
      totalQuestions: questions.length,
      correctAnswers: correctCount,
      timeSpent: (selectedSubject?.questionsCount || 0) * 60 - timer.timeLeft,
      date: new Date().toISOString()
    };

    const newSessions = [newSession, ...data.sessions];
    const totalAttempts = data.progress.totalAttempts + 1;
    const averageScore = Math.round(((data.progress.averageScore * data.progress.totalAttempts) + score) / totalAttempts * 10) / 10;

    // Update streak
    const { streakDays, lastStudyDate } = updateStreak(data);

    const updatedData = {
      ...data,
      sessions: newSessions,
      progress: {
        ...data.progress,
        totalAttempts,
        averageScore,
        streakDays,
        lastStudyDate,
      }
    };

    // Check badges
    const newBadges = checkAndUnlockBadges(updatedData);
    if (newBadges.length > 0) {
      updatedData.progress.badges = [...data.progress.badges, ...newBadges];
      if (data.settings.soundEnabled) playAchievementSound();
      const badgeText = newBadges.map(b => `${b.icon} ${b.name}`).join('<br>');
      setTimeout(() => {
        Swal.fire({
          title: '🎉 Huy hiệu mới!',
          html: badgeText,
          icon: 'success',
          timer: 3000,
          showConfirmButton: false,
        });
      }, 2500);
    }

    setData(updatedData);

    Swal.fire({
      title: 'Hoàn thành bài kiểm tra!',
      html: `Bạn đạt được <b>${score}/10</b> điểm.<br>Số câu đúng: ${correctCount}/${questions.length}`,
      icon: score >= 5 ? 'success' : 'warning',
      confirmButtonText: 'Xem lịch sử'
    }).then(() => {
      setActiveTab('history');
    });
  }, [data, selectedSubject, userAnswers]);

  const timer = useTimer(handleFinishTest);

  const handleStartTest = (subject: Subject) => {
    setSelectedSubject(subject);
    setCurrentQuestionIndex(0);
    setUserAnswers({});
    setIsTestActive(true);
    setActiveTab('test');
    timer.start(subject.questionsCount * 60);
  };

  const handleSelectAnswer = (questionId: string, answer: string) => {
    setUserAnswers(prev => ({ ...prev, [questionId]: answer }));
    if (data.settings.soundEnabled) {
      // Quick click sound for selection
      const audioCtx = new AudioContext();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.frequency.setValueAtTime(600, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.05);
      osc.start(audioCtx.currentTime);
      osc.stop(audioCtx.currentTime + 0.05);
    }
  };

  const handleAskAI = (question: string) => {
    setAiInitialInput(question);
    setActiveTab('ai-tutor');
  };

  const getIcon = (name: string) => {
    switch (name) {
      case 'Hash': return <Hash className="w-6 h-6" />;
      case 'Triangle': return <Triangle className="w-6 h-6" />;
      case 'Variable': return <Variable className="w-6 h-6" />;
      case 'BarChart': return <BarChart className="w-6 h-6" />;
      default: return <BookOpen className="w-6 h-6" />;
    }
  };

  // Dynamic sidebar progress
  const weekProgress = data.progress.totalAttempts > 0 
    ? Math.min(100, Math.round((data.sessions.filter(s => {
        const d = new Date(s.date);
        const now = new Date();
        const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        return d >= weekAgo;
      }).length / 7) * 100))
    : 0;

  return (
    <div className={cn("min-h-screen flex flex-col font-sans transition-colors duration-300", 
      data.settings.theme === 'dark' ? "bg-slate-900 text-slate-100" : "bg-slate-50 text-slate-800"
    )}>
      {/* Header */}
      <header className={cn("sticky top-0 z-40 w-full backdrop-blur-md border-b shadow-sm",
        data.settings.theme === 'dark' ? "bg-slate-900/80 border-slate-700" : "bg-white/80 border-slate-200"
      )}>
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg lg:hidden"
            >
              <Menu className="w-6 h-6 text-slate-600 dark:text-slate-400" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 math-gradient rounded-xl flex items-center justify-center text-white shadow-lg">
                <Brain className="w-6 h-6" />
              </div>
              <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-orange-500 hidden sm:block">
                Toán Vùng Cao
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!data.settings.apiKey && (
              <button 
                onClick={() => setShowSettings(true)}
                className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 rounded-full text-sm font-medium animate-pulse"
              >
                <Zap className="w-4 h-4" />
                Nhập API Key
              </button>
            )}
            <button 
              onClick={() => setShowSettings(true)}
              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-600 dark:text-slate-400 transition-colors"
            >
              <SettingsIcon className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      <div className="flex flex-1 max-w-7xl mx-auto w-full">
        {/* Sidebar */}
        <aside className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 border-r transform transition-transform duration-300 lg:relative lg:translate-x-0",
          data.settings.theme === 'dark' ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200",
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}>
          <div className="h-full flex flex-col">
            <div className="p-4 flex items-center justify-between lg:hidden">
              <h2 className="font-bold text-slate-800 dark:text-slate-100">Menu</h2>
              <button onClick={() => setIsSidebarOpen(false)}>
                <X className="w-6 h-6 text-slate-500" />
              </button>
            </div>
            <nav className="flex-1 p-4 space-y-2">
              <NavItem active={activeTab === 'home'} onClick={() => { setActiveTab('home'); setIsSidebarOpen(false); }} icon={<LayoutDashboard className="w-5 h-5" />} label="Trang chủ" />
              <NavItem active={activeTab === 'learn'} onClick={() => { setActiveTab('learn'); setIsSidebarOpen(false); }} icon={<BookOpen className="w-5 h-5" />} label="Học tập" />
              <NavItem active={activeTab === 'history'} onClick={() => { setActiveTab('history'); setIsSidebarOpen(false); }} icon={<History className="w-5 h-5" />} label="Lịch sử" />
              <NavItem active={activeTab === 'dashboard'} onClick={() => { setActiveTab('dashboard'); setIsSidebarOpen(false); }} icon={<Trophy className="w-5 h-5" />} label="Thành tích" />
              <NavItem active={activeTab === 'ai-tutor'} onClick={() => { setActiveTab('ai-tutor'); setIsSidebarOpen(false); }} icon={<MessageSquare className="w-5 h-5" />} label="Gia sư AI" />
            </nav>
            <div className="p-4 border-t border-slate-100 dark:border-slate-700">
              <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Tiến độ tuần</p>
                <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 transition-all duration-500" style={{ width: `${weekProgress}%` }} />
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-2">
                  {weekProgress > 0 
                    ? `Bạn đã hoàn thành ${weekProgress}% mục tiêu!`
                    : 'Hãy bắt đầu học để theo dõi tiến độ!'}
                </p>
              </div>
            </div>
          </div>
        </aside>

        {/* Overlay for mobile sidebar */}
        {isSidebarOpen && (
          <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setIsSidebarOpen(false)} />
        )}

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          <AnimatePresence mode="wait">
            {activeTab === 'home' && (
              <HomePage 
                data={data} 
                getIcon={getIcon}
                onSelectSubject={(subject) => { setSelectedSubject(subject); setActiveTab('learn'); }}
                onNavigate={(tab) => setActiveTab(tab as TabType)}
              />
            )}
            {activeTab === 'learn' && (
              <LearnPage
                data={data}
                selectedSubject={selectedSubject}
                getIcon={getIcon}
                onSelectSubject={setSelectedSubject}
                onStartTest={handleStartTest}
                onAskAI={handleAskAI}
              />
            )}
            {activeTab === 'test' && isTestActive && selectedSubject && (
              <TestPage
                data={data}
                selectedSubject={selectedSubject}
                currentQuestionIndex={currentQuestionIndex}
                userAnswers={userAnswers}
                timeLeft={timer.timeLeft}
                soundEnabled={data.settings.soundEnabled}
                onSelectAnswer={handleSelectAnswer}
                onPrevQuestion={() => setCurrentQuestionIndex(prev => prev - 1)}
                onNextQuestion={() => setCurrentQuestionIndex(prev => prev + 1)}
                onFinish={handleFinishTest}
              />
            )}
            {activeTab === 'history' && (
              <HistoryPage data={data} onNavigate={(tab) => setActiveTab(tab as TabType)} />
            )}
            {activeTab === 'dashboard' && (
              <DashboardPage data={data} />
            )}
            {activeTab === 'ai-tutor' && (
              <AiTutorPage
                apiKey={data.settings.apiKey}
                selectedModel={data.settings.selectedModel}
                subjectName={selectedSubject?.name}
                initialInput={aiInitialInput}
                onNeedApiKey={() => setShowSettings(true)}
              />
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Settings Modal */}
      <SettingsModal
        show={showSettings}
        onClose={() => setShowSettings(false)}
        data={data}
        setData={setData}
        onExport={exportData}
        onImport={importData}
      />

      {/* Mobile Bottom Navigation */}
      <nav className={cn(
        "lg:hidden sticky bottom-0 z-40 w-full border-t flex items-center justify-around p-2 pb-safe",
        data.settings.theme === 'dark' ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"
      )}>
        <MobileNavItem active={activeTab === 'home'} onClick={() => setActiveTab('home')} icon={<LayoutDashboard className="w-6 h-6" />} label="Chủ" />
        <MobileNavItem active={activeTab === 'learn'} onClick={() => setActiveTab('learn')} icon={<BookOpen className="w-6 h-6" />} label="Học" />
        <MobileNavItem active={activeTab === 'ai-tutor'} onClick={() => setActiveTab('ai-tutor')} icon={<MessageSquare className="w-6 h-6" />} label="AI" />
        <MobileNavItem active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} icon={<Trophy className="w-6 h-6" />} label="Điểm" />
      </nav>
    </div>
  );
}
