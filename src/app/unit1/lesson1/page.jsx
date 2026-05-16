import Link from "next/link";

export default function Lesson1() {
  return (
    <div className="max-w-4xl mx-auto bg-white p-12 rounded-3xl shadow-sm border border-slate-100 text-right" dir="rtl">
      <header className="mb-10">
        <p className="text-blue-600 font-bold mb-2">الوحدة 1 - الدرس 1</p>
        <h1 className="text-4xl font-bold text-slate-800">ما هو الروبوت؟</h1>
      </header>

      {/* قسم الرمز التعبيري بدلاً من الصورة */}
      <div className="bg-slate-50 rounded-3xl p-12 mb-10 border border-slate-100 flex justify-center items-center shadow-inner">
        <span className="text-9xl animate-bounce">🤖</span>
      </div>

      <div className="text-xl leading-relaxed text-slate-700 space-y-8 font-medium">
        <p className="border-r-4 border-blue-200 pr-4">
          الروبوت هو آلة إلكترونية مبرمجة تستطيع تنفيذ مجموعة من المهام والأوامر تلقائياً وبدقة متناهية دون الحاجة لتدخل بشري مستمر.
        </p>
        
        <div className="bg-blue-50 p-8 rounded-2xl border-r-8 border-blue-600 shadow-sm">
          يستعين الإنسان بالروبوتات لأداء الأعمال التي قد تكون صعبة، أو خطرة، أو مملة ومتكررة، وذلك لضمان السرعة وتجنب الأخطاء البشرية.
        </div>
      </div>

      <footer className="mt-16 flex justify-end pt-8 border-t border-slate-100">
        <Link 
          href="/unit1/lesson2" 
          className="bg-slate-900 text-white px-12 py-4 rounded-xl font-bold hover:bg-blue-600 transition-all shadow-lg active:scale-95"
        >
          الدرس التالي ⬅️
        </Link>
      </footer>
    </div>
  );
}