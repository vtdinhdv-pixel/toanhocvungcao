import { Badge, AppData, ALL_BADGES } from '../types';

export function checkAndUnlockBadges(data: AppData): Badge[] {
  const newBadges: Badge[] = [];
  const existingIds = new Set(data.progress.badges.map(b => b.id));

  for (const badge of ALL_BADGES) {
    if (existingIds.has(badge.id)) continue;

    let unlocked = false;

    switch (badge.condition) {
      case 'first-test':
        unlocked = data.sessions.length >= 1;
        break;
      case 'streak-7':
        unlocked = data.progress.streakDays >= 7;
        break;
      case 'perfect-10':
        unlocked = data.sessions.some(s => s.score === 10);
        break;
      case 'all-subjects':
        const subjectsWithSessions = new Set(data.sessions.map(s => s.subjectId));
        unlocked = data.subjects.every(s => subjectsWithSessions.has(s.id));
        break;
      case 'speed-run':
        unlocked = data.sessions.some(s => {
          const subject = data.subjects.find(sub => sub.id === s.subjectId);
          if (!subject) return false;
          const maxTime = subject.questionsCount * 60;
          return s.timeSpent <= maxTime * 0.5;
        });
        break;
      case 'score-80':
        unlocked = data.progress.averageScore >= 8 && data.progress.totalAttempts >= 3;
        break;
    }

    if (unlocked) {
      newBadges.push({ ...badge, unlockedAt: new Date().toISOString() });
    }
  }

  return newBadges;
}

export function updateStreak(data: AppData): { streakDays: number; lastStudyDate: string } {
  const today = new Date().toISOString().split('T')[0];
  const lastDate = data.progress.lastStudyDate;

  if (!lastDate) {
    return { streakDays: 1, lastStudyDate: today };
  }

  if (lastDate === today) {
    return { streakDays: data.progress.streakDays, lastStudyDate: today };
  }

  const last = new Date(lastDate);
  const now = new Date(today);
  const diffDays = Math.floor((now.getTime() - last.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays === 1) {
    return { streakDays: data.progress.streakDays + 1, lastStudyDate: today };
  }

  // Streak broken
  return { streakDays: 1, lastStudyDate: today };
}

export function getRankFromScore(avgScore: number, totalAttempts: number): { rank: string; emoji: string } {
  if (totalAttempts === 0) return { rank: 'Chưa xếp hạng', emoji: '🔘' };
  if (avgScore >= 9) return { rank: 'Kim Cương', emoji: '💎' };
  if (avgScore >= 8) return { rank: 'Vàng', emoji: '🥇' };
  if (avgScore >= 6) return { rank: 'Bạc', emoji: '🥈' };
  if (avgScore >= 4) return { rank: 'Đồng', emoji: '🥉' };
  return { rank: 'Sắt', emoji: '⚙️' };
}
