import Link from "next/link";

export default function Lesson6() {
  const codingBasics = [
    { 
      title: "1. التسلسل", 
      icon: "📋", 
      desc: "تنفيذ الأوامر البرمجية بالترتيب الصحيح واحداً تلو الآخر.",
      color: "border-green-500"
    },
    { 
      title: "2. التكرار", 
      icon: "🔄", 
      desc: "إعادة تنفيذ مجموعة من الأوامر لأكثر من مرة لتوفير الوقت والجهد.",
      color: "border-orange-500"
    },
    { 
      title: "3. اتخاذ القرار", 
      icon: "⚖️", 
      desc: "تنفيذ أمر معين فقط عند تحقق شرط محدد (مثل: إذا وجد عائق، توقف).",
      color: "border-purple-500"
    }
  ];

  return (
    <div className="max-w-4xl mx-auto bg-white p-12 rounded-3xl shadow-sm border border-slate-100 text-right" dir="rtl">
      {/* عنوان الدرس */}
      <header className="mb-10">
        <h1 className="text-4xl font-bold text-blue-600 mb-4">أساسيات برمجة الروبوت</h1>
        <p className="text-slate-600 text-lg font-medium">كيف يفهم الروبوت الأوامر وينفذها؟</p>
      </header>

      {/* قسم الرموز البرمجية بدلاً من الصورة */}
      <div className="bg-slate-900 rounded-3xl p-12 mb-10 flex justify-center items-center gap-8 shadow-xl">
        <span className="text-6xl opacity-80">💻</span>
        <span className="text-5xl text-blue-400 font-mono">{"{ ... }"}</span>
        <span className="text-6xl opacity-80">⚙️</span>
      </div>

      {/* قائمة المفاهيم البرمجية */}
      <div className="space-y-6">
        {codingBasics.map((basic, index) => (
          <div 
            key={`basic-${index}`} 
            className={`p-6 bg-slate-50 rounded-2xl border-r-8 ${basic.color} flex items-center gap-6 hover:bg-white hover:shadow-md transition-all duration-300`}
          >
            <span className="text-4xl bg-white p-3 rounded-xl shadow-sm">{basic.icon}</span>
            <div>
              <h3 className="font-bold text-2xl text-slate-800 mb-1">{basic.title}</h3>
              <p className="text-slate-600 text-lg leading-relaxed">{basic.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* أزرار التنقل */}
      <footer className="mt-16 flex justify-between items-center pt-8 border-t border-slate-100">
        <Link href="/unit1/lesson5" className="text-blue-600 font-bold hover:underline text-lg">
          ⬅️ السابق
        </Link>
        <Link 
          href="/unit1/lesson7" 
          className="bg-slate-900 text-white px-12 py-4 rounded-xl font-bold hover:bg-black transition-all shadow-lg active:scale-95"
        >
          التالي
        </Link>
      </footer>
    </div>
  );
}