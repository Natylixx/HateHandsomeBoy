"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { UserCircleIcon, PaletteIcon, ArrowRightIcon, ChevronLeftIcon } from "lucide-react";

export default function ProfileInputPage() {
  const router = useRouter();
  
  // Mock form states
  const [gender, setGender] = useState<"male" | "female" | null>(null);
  const [feature, setFeature] = useState<string>("");

  const handleAnalyze = () => {
    if (gender && feature) {
      router.push("/loading");
    }
  };

  return (
    <div className="flex flex-col min-h-screen px-6 pt-12 pb-24 bg-gray-50 animate-fade-in relative">
      <button 
        onClick={() => router.back()} 
        className="absolute top-6 left-4 p-2 text-gray-400 hover:text-gray-900 transition-colors z-10"
      >
        <ChevronLeftIcon className="w-8 h-8" />
      </button>

      <div className="space-y-4 mb-10 text-center mt-6 animate-fade-in-up">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100/50 backdrop-blur-sm text-emerald-600 mb-2 shadow-inner border border-emerald-200/50 relative">
          <div className="absolute inset-0 bg-emerald-400 rounded-full blur-xl opacity-20 animate-pulse-glow"></div>
          <UserCircleIcon className="w-8 h-8 relative z-10" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">暸解你的基礎特徵</h1>
        <p className="text-sm text-gray-500">
          讓我們掌握重點，找出最適合你的穿搭版型
        </p>
      </div>

      <div className="space-y-8 flex-1">
        
        {/* Gender Selection */}
        <section className="space-y-4 animate-slide-up" style={{ animationDelay: '100ms' }}>
          <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
            1. 生理偏好 <span className="text-red-500 text-sm">*</span>
          </h2>
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => setGender("male")}
              className={`py-4 rounded-xl border-2 font-medium transition-all duration-300 ${
                gender === "male" 
                ? "border-emerald-500 bg-emerald-50 text-emerald-700 shadow-[0_4px_15px_rgba(16,185,129,0.2)] scale-[1.02]" 
                : "border-gray-200 bg-white/80 text-gray-600 hover:border-emerald-300 hover:shadow-md hover:-translate-y-1"
              }`}
            >
              男生穿搭
            </button>
            <button 
              onClick={() => setGender("female")}
              className={`py-4 rounded-xl border-2 font-medium transition-all duration-300 ${
                gender === "female" 
                ? "border-emerald-500 bg-emerald-50 text-emerald-700 shadow-[0_4px_15px_rgba(16,185,129,0.2)] scale-[1.02]" 
                : "border-gray-200 bg-white/80 text-gray-600 hover:border-emerald-300 hover:shadow-md hover:-translate-y-1"
              }`}
            >
              女生穿搭
            </button>
          </div>
        </section>

        {/* Feature/Context Selection */}
        <section className="space-y-4 animate-slide-up" style={{ animationDelay: '250ms' }}>
          <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
            2. 想改善的最大痛點 <span className="text-red-500 text-sm">*</span>
          </h2>
          <div className="grid grid-cols-1 gap-3">
            {[
              "不知道怎麼抓頭髮/化妝",
              "身材比例不佳、想顯高顯瘦",
              "約會快到了衣服不知道怎麼搭",
              "想找到有質感的平替品牌"
            ].map((item, index) => (
              <button
                key={item}
                onClick={() => setFeature(item)}
                className={`flex items-center justify-between p-4 rounded-xl border-2 font-medium transition-all duration-300 text-left animate-slide-in-right ${
                  feature === item
                  ? "border-emerald-500 bg-emerald-50 text-emerald-700 shadow-[0_4px_15px_rgba(16,185,129,0.2)] scale-[1.01]" 
                  : "border-gray-200 bg-white/80 text-gray-600 hover:border-emerald-300 hover:shadow-md hover:translate-x-1"
                }`}
                style={{ animationDelay: `${300 + index * 100}ms` }}
              >
                {item}
                {feature === item && <PaletteIcon className="w-5 h-5 text-emerald-500 animate-scale-in" />}
              </button>
            ))}
          </div>
        </section>

      </div>

      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-4 bg-white/60 backdrop-blur-xl border-t border-white/40 pb-8 z-50">
        <button
          onClick={handleAnalyze}
          disabled={!gender || !feature}
          className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all duration-300 active:scale-[0.98] relative overflow-hidden ${
            gender && feature
              ? "bg-emerald-600 text-white hover:bg-emerald-700 shadow-[0_10px_25px_rgba(16,185,129,0.5)] hover:-translate-y-1" 
              : "bg-gray-200 text-gray-400 cursor-not-allowed shadow-none"
          }`}
        >
          {gender && feature && <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>}
          <span className="relative flex items-center gap-2">
            開始 AI 分析
            <ArrowRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </span>
        </button>
      </div>

    </div>
  );
}
