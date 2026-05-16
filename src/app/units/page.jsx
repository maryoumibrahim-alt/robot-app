import Link from "next/link";

export default function LessonsIndex() {
  const lessons = [
    { id: 1, title: "ما هو الروبوت؟", icon: "🤖" },
    { id: 2, title: "مكونات الروبوت", icon: "⚙️" },
    { id: 3, title: "أنواع الروبوتات", icon: "🛸" },
    { id: 4, title: "استخدامات الروبوت", icon: "🏗️" },
    { id: 5, title: "كيف يعمل الروبوت؟", icon: "🧠" },
    { id: 6, title: "أساسيات البرمجة", icon: "💻" },
    { id: 7, title: "المزايا والعيوب", icon: "⚖️" },
  ];

  return (
    <div className="py-10 text-right">
      <h2 className="text-4xl font-bold mb-12 text-blue-900">محتويات الوحدة الأولى</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {lessons.map((lesson) => (
          <Link key={lesson.id} href={`/unit1/lesson${lesson.id}`} 
                className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all flex flex-col items-start">
            <span className="text-4xl mb-4">{lesson.icon}</span>
            <h3 className="text-xl font-bold text-slate-800">الدرس {lesson.id}: {lesson.title}</h3>
            <span className="mt-4 text-blue-600 font-bold">ابدأ الدرس ←</span>
          </Link>
        ))}
      </div>
    </div>
  );
}