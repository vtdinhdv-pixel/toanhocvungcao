import { GoogleGenAI } from "@google/genai";

export const MODELS = [
  "gemini-2.5-flash",
  "gemini-2.5-pro",
  "gemini-2.0-flash",
];

export async function callGeminiAI(
  prompt: string,
  apiKey: string,
  selectedModel?: string,
  fallbackIndex = 0
): Promise<string | null> {
  if (!apiKey) return null;

  const ai = new GoogleGenAI({ apiKey });
  const model = selectedModel || MODELS[fallbackIndex];

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        temperature: 0.7,
      },
    });

    return response.text || "";
  } catch (error: any) {
    console.error(`Error with model ${model}:`, error);

    // Fallback to next model in list
    const currentIdx = MODELS.indexOf(model);
    const nextIdx = currentIdx >= 0 ? currentIdx + 1 : fallbackIndex + 1;

    if (nextIdx < MODELS.length) {
      return callGeminiAI(prompt, apiKey, MODELS[nextIdx], nextIdx);
    }

    throw error;
  }
}

export const generateMathPrompt = (topic: string, question: string, context: string = "vùng cao") => {
  return `Bạn là một gia sư Toán THCS tận tâm. Hãy giúp học sinh giải quyết vấn đề sau:
Chủ đề: ${topic}
Câu hỏi: ${question}

YÊU CẦU:
1. Giải thích khái niệm một cách trực quan, dễ hiểu.
2. Sử dụng ví dụ gần gũi với đời sống và văn hóa của học sinh ${context} (ví dụ: đếm gùi ngô, tính diện tích ruộng bậc thang, chia bánh dày, tính quãng đường đi chợ phiên...).
3. Hướng dẫn CHI TIẾT TỪNG BƯỚC giải bài tập.
4. TUYỆT ĐỐI KHÔNG cung cấp ngay đáp án cuối cùng. Hãy đặt câu hỏi gợi mở để học sinh tự suy nghĩ.
5. Sử dụng ngôn ngữ thân thiện, khích lệ.
6. Sử dụng định dạng Markdown và LaTeX cho công thức toán học (ví dụ: $x^2 + y^2 = z^2$).

Hãy trả lời bằng tiếng Việt.`;
};

export const generateQuizPrompt = (topic: string, difficulty: string, count: number) => {
  return `Bạn là giáo viên Toán THCS. Hãy tạo ${count} câu hỏi trắc nghiệm về chủ đề "${topic}" với độ khó "${difficulty}".

YÊU CẦU:
- Mỗi câu hỏi gắn với bối cảnh đời sống vùng cao Việt Nam
- Mỗi câu có 4 đáp án, chỉ 1 đáp án đúng
- Kèm lời giải chi tiết dùng LaTeX
- Trả về CHÍNH XÁC dưới dạng JSON array:
[
  {
    "content": "Nội dung câu hỏi",
    "options": ["A", "B", "C", "D"],
    "correctAnswer": "Đáp án đúng (giống hệt 1 trong 4 options)",
    "explanation": "Lời giải",
    "difficulty": "${difficulty}"
  }
]

CHỈ TRẢ VỀ JSON, KHÔNG viết gì thêm.`;
};
