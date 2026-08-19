import type { KnowledgeAnswer } from "@/types";

export const sampleQuestions = [
  "من التعبئة والتغليف الأردنية؟",
  "ما مجال المركز الوطني للتعبئة والتغليف؟",
  "كيف يعمل محرّك خطوط تغليف؟",
  "ماذا نعرف من الموقع فقط؟",
];

export const knowledgeAnswers: KnowledgeAnswer[] = [
  {
    id: "k1",
    question: "من التعبئة والتغليف الأردنية؟",
    answer: "التعبئة والتغليف الأردنية — المركز الوطني للتعبئة والتغليف. المجال المعلن: تعبئة وتغليف. المصدر: https://jordanpackaging.com/",
    citations: [{ title: "jordanpackaging.com", note: "صفحة عامة / من نحن كما فُحصت" }],
  },
  {
    id: "k2",
    question: "ما مجال المركز الوطني للتعبئة والتغليف؟",
    answer: "تعبئة وتغليف — استشارة تغليف غذائي لا تُسعَّر آلةً إلا بعد اعتمادك",
    citations: [{ title: "jordanpackaging.com", note: "مجال معلن كما فُحص" }],
  },
  {
    id: "k3",
    question: "كيف يعمل محرّك خطوط تغليف؟",
    answer: "الاقتراح يظهر في اللوح. التنفيذ (سعر، عرض، زيارة) لا يتم إلا باعتماد مدير المبيعات. استشارة تغليف غذائي لا تُسعَّر آلةً إلا بعد اعتمادك",
    citations: [{ title: "هذا التصور", note: "صفحة المحرّك — بيانات تجريبية" }],
  },
  {
    id: "k4",
    question: "ماذا نعرف من الموقع فقط؟",
    answer: "الموقع تأخر في الفحص الآلي. نبني على البطاقة والنطاق المعلن دون اختراع آلات. أرقام اللوح تجريبية.",
    citations: [{ title: "jordanpackaging.com", note: "ما هو منشور فقط" }],
  },
];

export const fallbackKnowledgeAnswer: KnowledgeAnswer = {
  id: "fallback",
  question: "",
  answer: "لا إجابة من مصدر معتمد داخل هذا التصور. نعتذر بدل الاختراع. اسأل المبيعات أو راجع الموقع.",
  citations: [{ title: "قاعدة الصدق", note: "المصدر أو الاعتذار" }],
};
