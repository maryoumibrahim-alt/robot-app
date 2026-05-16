import Link from "next/link";

export default function Lesson3() {
  const robotTypes = [
    { n: "الروبوت الصناعي", i: "🤖", d: "يستخدم في المصانع وخطوط الإنتاج لزيادة الكفاءة والسرعة ودقة العمل." },
    { n: "الروبوت الطبي", i: "🏥", d: "يساعد الأطباء في إجراء العمليات الجراحية المعقدة وتقديم الرعاية الصحية." },
    { n: "الروبوت التعليمي", i: "📚", d: "يستخدم كأداة تفاعلية في المدارس لتطوير مهارات الطلاب البرمجية." },
    { n: "الروبوت المنزلي", i: "🏠", d: "مثل روبوتات التنظيف الذكية التي تساعد في الأعمال المنزلية اليومية." }
  ];

  return (
    <div className="max-w-4xl mx-auto bg-white p-12 rounded-3xl shadow-sm border border-slate-100 text-right" dir="rtl">
      {/* عنوان الدرس */}
      <h1 className="text-4xl font-bold text-blue-600 mb-10">أنواع الروبوتات</h1>
      
      {/* شبكة عرض الأنواع مع الرموز */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {robotTypes.map((item, index) => (
          <div 
            key={`robot-type-${index}`} 
            className="p-8 border-2 border-slate-50 rounded-2xl bg-slate-50 hover:bg-white hover:border-blue-200 transition-all duration-300 shadow-sm group"
          >
            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform inline-block">
              {item.i}
            </div>
            <h3 className="font-bold text-2xl text-slate-800 mb-2">{item.n}</h3>
            <p className="text-slate-600 text-lg leading-relaxed">{item.d}</p>
          </div>
        ))}
      </div>

      {/* أزرار التنقل */}
      <footer className="mt-16 flex justify-between items-center pt-8 border-t border-slate-100">
        <Link href="/unit1/lesson2" className="text-blue-600 font-bold hover:underline">
          ⬅️ الدرس السابق
        </Link>
        <Link href="/unit1/lesson4" className="bg-slate-900 text-white px-12 py-4 rounded-xl font-bold hover:bg-black transition-colors shadow-lg">
          الدرس التالي
        </Link>
      </footer>
    </div>
  );
}