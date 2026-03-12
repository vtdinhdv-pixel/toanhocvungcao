export interface Subject {
  id: string;
  name: string;
  icon: string;
  questionsCount: number;
  description: string;
}

export interface Question {
  id: string;
  subjectId: string;
  content: string;
  type: 'multiple-choice' | 'text';
  options?: string[];
  correctAnswer: string;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface Session {
  id: string;
  subjectId: string;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  timeSpent: number;
  date: string;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  condition: string;
  unlockedAt?: string;
}

export interface Progress {
  totalAttempts: number;
  averageScore: number;
  streakDays: number;
  lastStudyDate?: string;
  weakTopics: string[];
  badges: Badge[];
}

export interface Settings {
  theme: 'light' | 'dark';
  soundEnabled: boolean;
  autoSave: boolean;
  apiKey: string;
  selectedModel: string;
}

export interface AppData {
  subjects: Subject[];
  questions: Question[];
  sessions: Session[];
  progress: Progress;
  settings: Settings;
}

export const ALL_BADGES: Badge[] = [
  { id: 'first-test', name: 'Ngôi Sao Mới', icon: '🌟', description: 'Hoàn thành bài kiểm tra đầu tiên', condition: 'first-test' },
  { id: 'streak-7', name: 'Kiên Trì 7 Ngày', icon: '🔥', description: 'Học 7 ngày liên tiếp', condition: 'streak-7' },
  { id: 'perfect-10', name: 'Điểm Tuyệt Đối', icon: '💯', description: 'Đạt 10/10 trong bài kiểm tra', condition: 'perfect-10' },
  { id: 'all-subjects', name: 'Bách Khoa', icon: '🧠', description: 'Hoàn thành tất cả môn học', condition: 'all-subjects' },
  { id: 'speed-run', name: 'Tốc Độ', icon: '⚡', description: 'Hoàn thành bài kiểm tra ≤ 50% thời gian', condition: 'speed-run' },
  { id: 'score-80', name: 'Học Sinh Giỏi', icon: '🏅', description: 'Đạt điểm trung bình ≥ 8', condition: 'score-80' },
];

export const INITIAL_DATA: AppData = {
  subjects: [
    { id: '1', name: 'Số học', icon: 'Hash', questionsCount: 5, description: 'Ôn tập về số tự nhiên, phân số, số thập phân.' },
    { id: '2', name: 'Hình học', icon: 'Triangle', questionsCount: 5, description: 'Tính diện tích, chu vi các hình cơ bản.' },
    { id: '3', name: 'Đại số', icon: 'Variable', questionsCount: 5, description: 'Làm quen với biểu thức đại số và phương trình.' },
    { id: '4', name: 'Thống kê', icon: 'BarChart', questionsCount: 4, description: 'Thu thập và biểu diễn dữ liệu.' },
  ],
  questions: [
    // === Số học (subjectId: '1') ===
    {
      id: 'q1',
      subjectId: '1',
      content: 'Nhà Mùa có 3 gùi ngô, mỗi gùi nặng 15kg. Sau khi bán đi 20kg ngô, nhà Mùa còn lại bao nhiêu kg ngô?',
      type: 'multiple-choice',
      options: ['25kg', '35kg', '45kg', '20kg'],
      correctAnswer: '25kg',
      explanation: 'Tổng số ngô ban đầu là $3 \\times 15 = 45$kg. Sau khi bán 20kg, còn lại $45 - 20 = 25$kg.',
      difficulty: 'easy'
    },
    {
      id: 'q2_so',
      subjectId: '1',
      content: 'Bố Páo đi chợ phiên mua 4 gói muối, mỗi gói giá 8.500 đồng. Bố Páo trả bằng tờ 50.000 đồng. Hỏi bố Páo được trả lại bao nhiêu?',
      type: 'multiple-choice',
      options: ['14.000 đồng', '16.000 đồng', '15.000 đồng', '17.000 đồng'],
      correctAnswer: '16.000 đồng',
      explanation: 'Tổng tiền muối: $4 \\times 8.500 = 34.000$ đồng. Tiền trả lại: $50.000 - 34.000 = 16.000$ đồng.',
      difficulty: 'easy'
    },
    {
      id: 'q3_so',
      subjectId: '1',
      content: 'Một gia đình trồng được 120 cây ngô. Trong đó $\\frac{3}{4}$ số cây đã ra bắp. Hỏi có bao nhiêu cây chưa ra bắp?',
      type: 'multiple-choice',
      options: ['30 cây', '40 cây', '90 cây', '25 cây'],
      correctAnswer: '30 cây',
      explanation: 'Số cây đã ra bắp: $120 \\times \\frac{3}{4} = 90$ cây. Số cây chưa ra bắp: $120 - 90 = 30$ cây.',
      difficulty: 'medium'
    },
    {
      id: 'q4_so',
      subjectId: '1',
      content: 'Lớp 6A có 32 học sinh. Trong đó $\\frac{5}{8}$ số học sinh là nữ. Hỏi lớp có bao nhiêu học sinh nam?',
      type: 'multiple-choice',
      options: ['10', '12', '14', '20'],
      correctAnswer: '12',
      explanation: 'Số nữ: $32 \\times \\frac{5}{8} = 20$ em. Số nam: $32 - 20 = 12$ em.',
      difficulty: 'medium'
    },
    {
      id: 'q5_so',
      subjectId: '1',
      content: 'Bản Phố có 245 hộ dân. Bản Sài có nhiều hơn Bản Phố 78 hộ. Hỏi cả hai bản có tổng cộng bao nhiêu hộ dân?',
      type: 'multiple-choice',
      options: ['568 hộ', '556 hộ', '546 hộ', '578 hộ'],
      correctAnswer: '568 hộ',
      explanation: 'Bản Sài: $245 + 78 = 323$ hộ. Tổng: $245 + 323 = 568$ hộ.',
      difficulty: 'easy'
    },

    // === Hình học (subjectId: '2') ===
    {
      id: 'q2',
      subjectId: '2',
      content: 'Một thửa ruộng bậc thang hình chữ nhật có chiều dài 20m và chiều rộng 15m. Tính diện tích của thửa ruộng đó.',
      type: 'multiple-choice',
      options: ['300m²', '350m²', '250m²', '400m²'],
      correctAnswer: '300m²',
      explanation: 'Diện tích hình chữ nhật là $S = dài \\times rộng = 20 \\times 15 = 300$m².',
      difficulty: 'easy'
    },
    {
      id: 'q2_hh',
      subjectId: '2',
      content: 'Sân trường hình vuông có cạnh 25m. Tính chu vi sân trường.',
      type: 'multiple-choice',
      options: ['100m', '625m', '50m', '75m'],
      correctAnswer: '100m',
      explanation: 'Chu vi hình vuông: $P = 4 \\times 25 = 100$m.',
      difficulty: 'easy'
    },
    {
      id: 'q3_hh',
      subjectId: '2',
      content: 'Một mảnh đất hình tam giác có đáy 12m, chiều cao 8m. Tính diện tích mảnh đất.',
      type: 'multiple-choice',
      options: ['48m²', '96m²', '36m²', '64m²'],
      correctAnswer: '48m²',
      explanation: 'Diện tích hình tam giác: $S = \\frac{1}{2} \\times đáy \\times cao = \\frac{1}{2} \\times 12 \\times 8 = 48$m².',
      difficulty: 'medium'
    },
    {
      id: 'q4_hh',
      subjectId: '2',
      content: 'Tính diện tích hình thang có đáy lớn 18m, đáy nhỏ 12m, chiều cao 6m.',
      type: 'multiple-choice',
      options: ['90m²', '108m²', '72m²', '80m²'],
      correctAnswer: '90m²',
      explanation: 'Diện tích hình thang: $S = \\frac{(a+b)}{2} \\times h = \\frac{(18+12)}{2} \\times 6 = 90$m².',
      difficulty: 'medium'
    },
    {
      id: 'q5_hh',
      subjectId: '2',
      content: 'Một cái ao hình tròn có bán kính 7m. Tính diện tích mặt ao (lấy $\\pi \\approx 3,14$).',
      type: 'multiple-choice',
      options: ['153,86m²', '43,96m²', '21,98m²', '307,72m²'],
      correctAnswer: '153,86m²',
      explanation: 'Diện tích hình tròn: $S = \\pi \\times r^2 = 3,14 \\times 7^2 = 153,86$m².',
      difficulty: 'hard'
    },

    // === Đại số (subjectId: '3') ===
    {
      id: 'q1_ds',
      subjectId: '3',
      content: 'Tìm x biết: $x + 15 = 42$',
      type: 'multiple-choice',
      options: ['27', '57', '37', '17'],
      correctAnswer: '27',
      explanation: '$x = 42 - 15 = 27$.',
      difficulty: 'easy'
    },
    {
      id: 'q2_ds',
      subjectId: '3',
      content: 'Tìm x: $3x - 7 = 20$',
      type: 'multiple-choice',
      options: ['9', '7', '13', '27'],
      correctAnswer: '9',
      explanation: '$3x = 20 + 7 = 27$, suy ra $x = 27 \\div 3 = 9$.',
      difficulty: 'medium'
    },
    {
      id: 'q3_ds',
      subjectId: '3',
      content: 'Tính giá trị biểu thức: $2a + 3b$ khi $a = 4$ và $b = 5$.',
      type: 'multiple-choice',
      options: ['23', '19', '21', '25'],
      correctAnswer: '23',
      explanation: '$2 \\times 4 + 3 \\times 5 = 8 + 15 = 23$.',
      difficulty: 'easy'
    },
    {
      id: 'q4_ds',
      subjectId: '3',
      content: 'Tìm x: $\\frac{x}{4} = 12$',
      type: 'multiple-choice',
      options: ['48', '3', '16', '36'],
      correctAnswer: '48',
      explanation: '$x = 12 \\times 4 = 48$.',
      difficulty: 'easy'
    },
    {
      id: 'q5_ds',
      subjectId: '3',
      content: 'Thu gọn biểu thức: $5x + 3 - 2x + 7$',
      type: 'multiple-choice',
      options: ['$3x + 10$', '$7x + 10$', '$3x - 4$', '$7x - 4$'],
      correctAnswer: '$3x + 10$',
      explanation: '$5x - 2x = 3x$ và $3 + 7 = 10$. Vậy kết quả là $3x + 10$.',
      difficulty: 'medium'
    },

    // === Thống kê (subjectId: '4') ===
    {
      id: 'q1_tk',
      subjectId: '4',
      content: 'Lớp 6B ghi lại điểm Toán của 5 bạn: 7, 8, 6, 9, 5. Tính điểm trung bình của lớp.',
      type: 'multiple-choice',
      options: ['7', '6', '8', '6,5'],
      correctAnswer: '7',
      explanation: 'Trung bình cộng: $\\frac{7+8+6+9+5}{5} = \\frac{35}{5} = 7$.',
      difficulty: 'easy'
    },
    {
      id: 'q2_tk',
      subjectId: '4',
      content: 'Trong bảng khảo sát về vật nuôi, có: Trâu: 12 hộ, Bò: 15 hộ, Dê: 8 hộ, Gà: 20 hộ. Hỏi tổng số hộ được khảo sát?',
      type: 'multiple-choice',
      options: ['55 hộ', '45 hộ', '50 hộ', '60 hộ'],
      correctAnswer: '55 hộ',
      explanation: 'Tổng: $12 + 15 + 8 + 20 = 55$ hộ.',
      difficulty: 'easy'
    },
    {
      id: 'q3_tk',
      subjectId: '4',
      content: 'Dãy số liệu về chiều cao (cm) của 6 bạn: 140, 145, 138, 150, 142, 145. Số nào xuất hiện nhiều nhất (mốt)?',
      type: 'multiple-choice',
      options: ['145', '140', '142', '150'],
      correctAnswer: '145',
      explanation: 'Mốt (Mo) là giá trị xuất hiện nhiều nhất. Số 145 xuất hiện 2 lần, nhiều nhất.',
      difficulty: 'medium'
    },
    {
      id: 'q4_tk',
      subjectId: '4',
      content: 'Cho dãy số: 3, 5, 7, 9, 11. Tìm trung vị của dãy số.',
      type: 'multiple-choice',
      options: ['7', '5', '9', '6'],
      correctAnswer: '7',
      explanation: 'Dãy số đã sắp xếp tăng dần có 5 phần tử. Trung vị là phần tử ở vị trí giữa: số thứ 3, tức là 7.',
      difficulty: 'medium'
    },
  ],
  sessions: [],
  progress: {
    totalAttempts: 0,
    averageScore: 0,
    streakDays: 0,
    lastStudyDate: undefined,
    weakTopics: [],
    badges: []
  },
  settings: {
    theme: 'light',
    soundEnabled: true,
    autoSave: true,
    apiKey: '',
    selectedModel: 'gemini-2.5-flash'
  }
};
