import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, ArrowLeft } from 'lucide-react';
import { cn } from '../../lib/utils';
import { SubjectCard } from '../ui/SubjectCard';
import { MarkdownRenderer } from '../shared/MarkdownRenderer';
import { AppData, Subject } from '../../types';

interface LearnPageProps {
  data: AppData;
  selectedSubject: Subject | null;
  getIcon: (name: string) => React.ReactNode;
  onSelectSubject: (subject: Subject | null) => void;
  onStartTest: (subject: Subject) => void;
  onAskAI: (question: string) => void;
}

const KNOWLEDGE_MAP: Record<string, { title: string; items: string[] }> = {
  '1': {
    title: 'Kiến thức Số học',
    items: [
      'Phép cộng: Gom các vật phẩm lại với nhau.',
      'Phép trừ: Tính số lượng còn lại sau khi bán hoặc sử dụng.',
      'Phép nhân: Tính tổng khi có nhiều nhóm vật phẩm giống nhau.',
      'Phân số: Biểu diễn một phần của tổng thể.',
    ]
  },
  '2': {
    title: 'Kiến thức Hình học',
    items: [
      'Chu vi: Tổng độ dài các cạnh bao quanh hình.',
      'Diện tích hình chữ nhật: $S = dài \\times rộng$.',
      'Diện tích hình tam giác: $S = \\frac{1}{2} \\times đáy \\times cao$.',
      'Diện tích hình thang: $S = \\frac{(a+b)}{2} \\times h$.',
      'Diện tích hình tròn: $S = \\pi \\times r^2$.',
    ]
  },
  '3': {
    title: 'Kiến thức Đại số',
    items: [
      'Biến số: Dùng chữ cái (x, y, a, b) để biểu diễn số chưa biết.',
      'Phương trình bậc nhất: Tìm giá trị x thỏa mãn đẳng thức.',
      'Biểu thức đại số: Tính giá trị khi biết giá trị các biến.',
      'Thu gọn: Gộp các hạng tử đồng dạng lại.',
    ]
  },
  '4': {
    title: 'Kiến thức Thống kê',
    items: [
      'Trung bình cộng: Tổng các giá trị chia cho số lượng.',
      'Mốt (Mode): Giá trị xuất hiện nhiều nhất.',
      'Trung vị: Giá trị ở vị trí giữa khi sắp xếp.',
      'Biểu đồ: Cách trình bày dữ liệu trực quan.',
    ]
  }
};

export function LearnPage({ data, selectedSubject, getIcon, onSelectSubject, onStartTest, onAskAI }: LearnPageProps) {
  const knowledge = selectedSubject ? KNOWLEDGE_MAP[selectedSubject.id] : null;
  const questions = selectedSubject ? data.questions.filter(q => q.subjectId === selectedSubject.id) : [];

  return (
    <motion.div 
      key="learn"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {selectedSubject ? (
        <div className="space-y-6">
          <button 
            onClick={() => onSelectSubject(null)}
            className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Quay lại danh sách
          </button>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100">{selectedSubject.name}</h2>
              <p className="text-slate-500 dark:text-slate-400">{selectedSubject.description}</p>
            </div>
            <button 
              onClick={() => onStartTest(selectedSubject)}
              className="px-6 py-2.5 math-gradient text-white rounded-xl font-bold shadow-lg hover:scale-105 transition-transform"
            >
              Bắt đầu kiểm tra
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {/* Knowledge section */}
              {knowledge && (
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
                  <h4 className="text-lg font-bold mb-4 flex items-center gap-2 text-slate-800 dark:text-slate-100">
                    <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    {knowledge.title}
                  </h4>
                  <div className="prose prose-slate dark:prose-invert max-w-none">
                    <ul className="list-disc pl-5 space-y-2">
                      {knowledge.items.map((item, i) => (
                        <li key={i}>
                          <MarkdownRenderer content={item} />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Questions list */}
              <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
                <h4 className="text-lg font-bold mb-4 text-slate-800 dark:text-slate-100">Câu hỏi luyện tập ({questions.length} câu)</h4>
                <div className="space-y-4">
                  {questions.map((q, idx) => (
                    <div key={q.id} className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl border border-slate-200 dark:border-slate-600">
                      <p className="font-medium text-slate-800 dark:text-slate-100 mb-2">{idx + 1}. {q.content}</p>
                      <div className="flex items-center gap-2">
                        <span className={cn(
                          "text-xs px-2 py-1 rounded-full font-bold uppercase",
                          q.difficulty === 'easy' ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" :
                          q.difficulty === 'medium' ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400" :
                          "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                        )}>
                          {q.difficulty === 'easy' ? 'Dễ' : q.difficulty === 'medium' ? 'Vừa' : 'Khó'}
                        </span>
                        <button 
                          onClick={() => onAskAI(`Hãy hướng dẫn mình giải câu hỏi này: ${q.content}`)}
                          className="text-xs text-blue-600 dark:text-blue-400 font-bold hover:underline"
                        >
                          Hỏi gia sư AI
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-blue-600 p-6 rounded-2xl text-white shadow-xl">
                <h4 className="font-bold mb-2">Bạn đang gặp khó khăn?</h4>
                <p className="text-blue-100 text-sm mb-4">Gia sư AI luôn sẵn sàng hỗ trợ bạn giải thích từng bước một.</p>
                <button 
                  onClick={() => onAskAI('')}
                  className="w-full py-2 bg-white text-blue-600 rounded-lg font-bold hover:bg-blue-50 transition-colors"
                >
                  Chat với AI ngay
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6">Chọn chủ đề học tập</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.subjects.map(subject => (
              <SubjectCard 
                key={subject.id} 
                subject={subject} 
                icon={getIcon(subject.icon)}
                onClick={() => onSelectSubject(subject)}
              />
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
