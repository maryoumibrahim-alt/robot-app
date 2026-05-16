import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20 px-4 min-h-[80vh]">
      {/* شارة الترحيب */}
      <div className="bg-blue-100 text-blue-700 px-6 py-2 rounded-full text-sm font-bold mb-8 animate-fade-in">
        أهلاً بك في منصة عالم الروبوتات 🚀
      </div>

      {/* العنوان الرئيسي */}
      <h1 className="text-5xl md:text-6xl font-black text-slate-800 mb-8 leading-tight">
        اكتشف مستقبل التكنولوجيا <br /> 
        في <span className="text-blue-600">عالم الروبوت</span>
      </h1>

      {/* الوصف */}
      <p className="text-xl text-slate-600 mb-12 max-w-2xl leading-relaxed">
        منصة تعليمية متطورة توفر لك كل ما تحتاجه لفهم وبرمجة الآلات الذكية بأسلوب مبسط وشيق.
      </p>

      {/* زر الانطلاق */}
      <Link 
        href="/unit1" 
        className="bg-blue-600 text-white px-12 py-5 rounded-2xl text-xl font-bold hover:scale-110 transition-all shadow-xl hover:bg-blue-700 active:scale-95 mb-20"
      >
        ابدأ رحلة التعلم الآن
      </Link>
      
      {/* القسم البديل للصورة (تصميم أيقوني) */}
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col items-center">
          <span className="text-5xl mb-4">🦾</span>
          <h3 className="font-bold text-slate-800">هندسة متطورة</h3>
        </div>
        <div className="bg-blue-600 p-8 rounded-3xl shadow-xl flex flex-col items-center transform scale-110">
          <span className="text-6xl mb-4">🤖</span>
          <h3 className="font-bold text-white text-xl">ذكاء اصطناعي</h3>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col items-center">
          <span className="text-5xl mb-4">💻</span>
          <h3 className="font-bold text-slate-800">برمجة ذكية</h3>
        </div>
      </div>
    </div>
  );
}