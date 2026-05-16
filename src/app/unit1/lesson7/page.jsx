import Link from "next/link";

export default function Lesson7() {
  return (
    <div className="max-w-4xl mx-auto bg-white p-12 rounded-3xl shadow-sm border border-slate-100 text-right" dir="rtl">
      {/* عنوان الدرس */}
      <h1 className="text-4xl font-bold text-blue-600 mb-10">مزايا وعيوب الروبوت</h1>
      
      <div className="grid md:grid-cols-2 gap-8">
        {/* قسم المزايا */}
        <div className="p-8 bg-green-50 rounded-2xl border-t-8 border-green-500 shadow-sm">
          <h2 className="text-2xl font-bold text-green-700 mb-6">المزايا</h2>
          <div className="space-y-4 text-gray-700 text-lg">
            <p className="flex items-center gap-2 font-medium"><span>•</span> السرعة والدقة العالية في تنفيذ المهام الصعبة.</p>
            <p className="flex items-center gap-2 font-medium"><span>•</span> القدرة على العمل في البيئات الخطرة على البشر.</p>
            <p className="flex items-center gap-2 font-medium"><span>•</span> تقليل نسبة الأخطاء البشرية وزيادة كفاءة الإنتاج.</p>
          </div>
        </div>

        {/* قسم العيوب */}
        <div className="p-8 bg-red-50 rounded-2xl border-t-8 border-red-500 shadow-sm">
          <h2 className="text-2xl font-bold text-red-700 mb-6">العيوب</h2>
          <div className="space-y-4 text-gray-700 text-lg">
            <p className="flex items-center gap-2 font-medium"><span>•</span> ارتفاع التكلفة المالية الأولية للتصنيع والبرمجة.</p>
            <p className="flex items-center gap-2 font-medium"><span>•</span> الحاجة المستمرة للصيانة الدورية وتحديث الأنظمة.</p>
            <p className="flex items-center gap-2 font-medium"><span>•</span> التأثير المحتمل على توفر بعض الوظائف التقليدية.</p>
          </div>
        </div>
      </div>

      {/* الخاتمة */}
      <div className="mt-12 p-8 bg-blue-50 rounded-2xl text-center">
        <p className="text-blue-900 text-xl font-bold">تم الانتهاء من جميع دروس الوحدة بنجاح 🎓</p>
      </div>

      {/* زر الاختبار النهائي */}
      <footer className="mt-12 flex justify-center pt-8 border-t border-slate-100">
        <Link 
          href="/exam" 
          className="bg-blue-600 text-white px-16 py-5 rounded-2xl text-xl font-bold shadow-lg hover:bg-blue-700 transition-all"
        >
          الانتقال للاختبار النهائي
        </Link>
      </footer>
    </div>
  );
}