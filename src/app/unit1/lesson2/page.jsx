import Link from "next/link";

export default function Lesson2() {
  const components = [
    { 
      title: "وحدة التحكم", 
      icon: "🧠", 
      desc: "تعتبر بمثابة عقل الروبوت؛ فهي المسؤولة عن معالجة البيانات واتخاذ القرارات." 
    },
    { 
      title: "الحساسات (المستشعرات)", 
      icon: "👀", 
      desc: "هي أدوات تمكن الروبوت من الشعور بالبيئة المحيطة مثل الضوء والمسافة." 
    },
    { 
      title: "المحركات والأطراف", 
      icon: "🦾", 
      desc: "هي الأجزاء التي تمنح الروبوت القدرة على الحركة وتنفيذ المهام الفعلية." 
    }
  ];

  return (
    <div className="max-w-4xl mx-auto bg-white p-12 rounded-3xl shadow-sm border border-slate-100 text-right" dir="rtl">
      {/* عنوان الدرس */}
      <h1 className="text-4xl font-bold text-blue-600 mb-10 border-r-8 border-blue-600 pr-4">مكونات الروبوت الأساسية</h1>
      
      {/* قائمة المكونات مع الرموز */}
      <div className="space-y-6">
        {components.map((comp, index) => (
          <div 
            key={`comp-${index}`} 
            className="p-6 bg-slate-50 rounded-2xl border-r-4 border-blue-600 flex items-start gap-4 hover:bg-blue-50 transition-colors duration-300"
          >
            <span className="text-4xl shrink-0">{comp.icon}</span>
            <div>
              <h3 className="font-bold text-2xl text-blue-900 mb-1">{comp.title}</h3>
              <p className="text-slate-700 text-lg leading-relaxed">{comp.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* أزرار التنقل */}
      <footer className="mt-16 flex justify-between items-center pt-8 border-t border-slate-100">
        <Link href="/unit1/lesson1" className="text-blue-600 font-bold hover:underline text-lg">
          ⬅️ السابق
        </Link>
        <Link href="/unit1/lesson3" className="bg-slate-900 text-white px-12 py-4 rounded-xl font-bold hover:bg-black transition-all shadow-lg">
          التالي
        </Link>
      </footer>
    </div>
  );
}