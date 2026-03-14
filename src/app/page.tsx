import Link from "next/link";
import { SparklesIcon } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center animate-fade-in relative z-10 bg-gradient-to-br from-emerald-50/80 via-white to-amber-50/80 backdrop-blur-3xl overflow-hidden">
      
      {/* Decorative blurred background shapes */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-float"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-float-fast"></div>

      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-sm mt-12 mb-20 space-y-8 animate-fade-in-up">
        
        {/* Logo or Icon Area */}
        <div className="w-24 h-24 rounded-full bg-white/60 backdrop-blur-md shadow-xl shadow-emerald-200/50 flex items-center justify-center transform hover:scale-110 transition-transform duration-500 animate-pulse-glow border border-white/50">
           <SparklesIcon className="w-12 h-12 text-emerald-500" />
        </div>

        <div className="space-y-4">
          <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 drop-shadow-sm">
            恨<span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-amber-500">帥潮</span>
          </h1>
          <p className="text-xl font-medium text-gray-600 leading-relaxed max-w-[280px] mx-auto mt-4">
            恨帥潮、理解帥潮、<br/>成為帥潮
          </p>
        </div>

      </div>

      <div className="w-full max-w-sm pb-12 animate-slide-up" style={{ animationDelay: '200ms' }}>
        <Link 
          href="/style-select"
          className="group relative flex w-full justify-center rounded-2xl border border-white/20 bg-emerald-600/90 backdrop-blur-sm py-4 px-4 text-lg font-bold text-white shadow-[0_0_20px_rgba(16,185,129,0.4)] hover:bg-emerald-700 hover:shadow-[0_0_30px_rgba(16,185,129,0.6)] hover:-translate-y-1 transition-all duration-300 active:scale-[0.98] overflow-hidden"
        >
          {/* Shine effect on button */}
          <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
          <span className="relative flex items-center gap-2">
            開始專屬 AI 診斷
            <span className="flex items-center group-hover:translate-x-1 transition-transform">
              →
            </span>
          </span>
        </Link>
        <p className="mt-5 text-xs text-gray-400 font-medium tracking-wide">✨ 為即將到來的重要約會準備吧</p>
      </div>
    </div>
  );
}
