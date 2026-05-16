import Link from "next/link";

export default function Lesson5() {
  const steps = [
    { 
      t: "أولاً: استقبال البيانات (Sensing)", 
      i: "📡",
      d: "تبدأ دورة العمل عندما تقوم الحساسات بجمع المعلومات والبيانات من البيئة المحيطة وإرسالها كإشارات كهربائية." 
    },
    { 
      t: "ثانياً: معالجة البيانات (Processing)", 
      i: "⚙️",
      d: "تنتقل الإشارات إلى وحدة التحكم (المعالج)، حيث يتم تحليل البيانات واتخاذ القرار المناسب بناءً على البرمجة." 
    },
    { 
      t: "ثالثاً: تنفيذ الأوامر (Action)", 
      i: "🦾",
      d: "يتحول القرار إلى فعل حقيقي، حيث يرسل المعالج أوامر للمحركات أو الأطراف للقيام بحركة معينة أو تنفيذ مهمة." 
    }
  ];

  return (
    <div className="max-w-4xl mx-auto bg-white p-12 rounded-3xl shadow-sm border border-slate-100 text-right" dir="rtl">
      {/* عنوان الدرس */}
      <div className="border-r-8 border-blue-600 pr-6 mb-12">
        <h1 className="text-4xl font-bold text-slate-800">دورة عمل الروبوت</h1>
        <p className="text-blue-600 text-xl font-medium mt-2">كيف يفكر الروبوت وينفذ المهام؟</p>
      </div>
      
      {/* عرض الخطوات مع الرموز */}
      <div className="grid gap-8">
        {steps.map((step, i) => (
          <div key={`step-${i}`} className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:border-blue-200 transition-all hover:bg-white hover:shadow-md group">
            <div className="flex items-center gap-4 mb-4">
              <span className="w-14 h-14 bg-blue-600 text-white rounded-xl flex items-center justify-center text-2xl font-bold shadow-md">
                {i + 1}
              </span>
              <div className="text-4xl group-hover:scale-125 transition-transform duration-300">
                {step.i}
              </div>
              <h3 className="text-2xl font-bold text-slate-800">{step.t}</h3>
            </div>
            <p className="text-slate-600 text-lg leading-relaxed pr-2 font-medium">
              {step.d}
            </p>
          </div>
        ))}
      </div>

      {/* أزرار التنقل */}
      <footer className="mt-16 flex justify-between items-center pt-8 border-t border-slate-100">
        <Link href="/unit1/lesson4" className="text-blue-600 font-bold hover:bg-blue-50 px-6 py-3 rounded-xl transition">
          ⬅️ الدرس السابق
        </Link>
        <Link href="/unit1/lesson6" className="bg-slate-900 text-white px-12 py-4 rounded-xl font-bold hover:bg-black transition-all shadow-lg active:scale-95">
          الدرس التالي
        </Link>
      </footer>
    </div>
  );
}