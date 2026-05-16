"use client";

import { useState } from "react";
import Link from "next/link";

export default function ExamPage() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const questions = [
    {
      q: "الروبوت هو آلة إلكترونية مبرمجة تستطيع تنفيذ الأوامر تلقائيًا؟",
      options: ["صح", "خطأ"],
      ans: 0
    },
    {
      q: "ما هو الجزء المسؤول عن معالجة البيانات واتخاذ القرار في الروبوت؟",
      options: ["المحركات", "وحدة التحكم", "الحساسات"],
      ans: 1
    },
    {
      q: "تُستخدم الحساسات في الروبوت من أجل:",
      options: ["توليد الطاقة", "استقبال المعلومات من البيئة", "تحريك الأذرع"],
      ans: 1
    },
    {
      q: "أي نوع من الروبوتات يُستخدم لمساعدة الأطباء في الجراحة؟",
      options: ["الروبوت الطبي", "الروبوت الصناعي", "الروبوت التعليمي"],
      ans: 0
    },
    {
      q: "من عيوب الروبوتات التي يجب مراعاتها:",
      options: ["السرعة والدقة", "العمل في الأماكن الخطرة", "ارتفاع التكلفة والصيانة"],
      ans: 2
    }
  ];

  const handleAnswer = (index) => {
    if (index === questions[current].ans) {
      setScore(score + 1);
    }

    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      setIsFinished(true);
    }
  };

  if (isFinished) {
    return (
      <div className="max-w-md mx-auto mt-20 p-10 bg-white rounded-[2.5rem] shadow-xl text-center border border-slate-100">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">تهانينا! 🎉</h2>
        <p className="text-lg text-slate-500 mb-6">لقد أتممت اختبار منصة عالم الروبوتات بنجاح</p>
        <div className="text-6xl font-black text-blue-600 mb-8">
          {score} <span className="text-2xl text-slate-400">/ 5</span>
        </div>
        <Link href="/unit1" className="block w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors">
          العودة للدروس
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto mt-10 px-4">
      <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 text-right">
        <div className="flex justify-between items-center mb-10">
          <span className="text-slate-400 font-bold">السؤال {current + 1} من 5</span>
          <div className="h-2 w-32 bg-slate-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-blue-500 transition-all duration-500" 
              style={{ width: `${((current + 1) / 5) * 100}%` }}
            ></div>
          </div>
        </div>

        <h3 className="text-2xl font-bold text-slate-800 mb-10 leading-relaxed">
          {questions[current].q}
        </h3>

        <div className="grid gap-4">
          {questions[current].options.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleAnswer(i)}
              className="w-full text-right p-5 border-2 border-slate-50 rounded-2xl font-bold text-slate-700 hover:border-blue-500 hover:bg-blue-50 transition-all"
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}