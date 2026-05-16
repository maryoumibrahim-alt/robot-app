import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "عالم الروبوتات التعليمي",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-slate-50 min-h-screen font-sans">
        <nav className="bg-white border-b p-4 sticky top-0 z-50 shadow-sm">
          <div className="max-w-6xl mx-auto flex justify-between items-center">
            <Link href="/" className="text-2xl font-black text-blue-600">🤖 عالم الروبوتات</Link> 
            <div className="flex gap-8 font-bold text-slate-600">
              <Link href="/" className="hover:text-blue-600 transition-colors">الرئيسية</Link>
              <Link href="/unit1" className="hover:text-blue-600 transition-colors">الدروس</Link>
              <Link href="/exam" className="hover:text-blue-600 transition-colors">الاختبار</Link>
            </div>
          </div>
        </nav>
        <main className="max-w-6xl mx-auto p-6">{children}</main>
      </body>
    </html>
  );
}