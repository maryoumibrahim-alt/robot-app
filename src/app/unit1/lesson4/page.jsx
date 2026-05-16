import Link from "next/link";

export default function Lesson4() {
  const usages = [
    { text: "الصناعة لزيادة الإنتاج والدقة العالية.", icon: "🏭" },
    { text: "الطب لمساعدة الأطباء في المهام والعمليات المعقدة.", icon: "🩺" },
    { text: "الفضاء لاستكشاف الكواكب البعيدة والظروف القاسية.", icon: "🚀" },
    { text: "عمليات الإنقاذ في الأماكن الخطرة والبحث عن المفقودين.", icon: "🆘" }
  ];

  return (
    <div className="max-w-4xl mx-auto bg-white p-12 rounded-3xl shadow-sm border border-slate-100 text-right" dir="rtl">
      {/* عنوان الدرس */}
      <header className="mb-10">
        <h1 className="text-4xl font-bold text-blue-600 mb-4">استخدامات الروبوت</h1>
        <p className="text-slate-600 text-lg font-medium">أين نجد الروبوتات في حياتنا اليومية وفي المستقبل؟</p>
      </header>

      {/* قسم الرموز التفاعلية بدلاً من الصورة */}
      <div className="bg-blue-50 rounded-3xl p-10 mb-10 border border-blue-100 flex justify-around items-center shadow-inner">
        <span className="text-6xl animate-pulse">🏭</span>
        <span className="text-6xl animate-bounce">🩺</span>
        <span className="text-6xl animate-pulse">🚀</span>
        <span className="text-6xl animate-bounce">🆘</span>
      </div>

      {/* قائمة الاستخدامات */}
      <div className="space-y-4">
        {usages.map((use, index) => (
          <div 
            key={`usage-${index}`} 
            className="flex items-center gap-4 p-5 bg-slate-50 rounded-2xl hover:bg-white hover:shadow-md transition-all duration-300 border border-transparent hover:border-blue-200"
          >
            <span className="text-3xl shrink-0 bg-white p-3 rounded-xl shadow-sm">{use.icon}</span>
            <p className="text-xl text-slate-700 font-medium leading-relaxed">{use.text}</p>
          </div>
        ))}
      </div>

      {/* أزرار التنقل */}
      <footer className="mt-16 flex justify-between items-center pt-8 border-t border-slate-100">
        <Link href="/unit1/lesson3" className="text-blue-600 font-bold hover:underline text-lg">
          ⬅️ السابق
        </Link>
        <Link 
          href="/unit1/lesson5" 
          className="bg-slate-900 text-white px-12 py-4 rounded-xl font-bold hover:bg-black transition-all shadow-lg active:scale-95"
        >
          التالي
        </Link>
      </footer>
    </div>
  );
}