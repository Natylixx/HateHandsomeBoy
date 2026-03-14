"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2Icon, ScanSearchIcon, SparklesIcon } from "lucide-react";

const loadingTexts = [
  "正在分析您的五官比例...",
  "為您比對最新季 GU / ZARA 單品...",
  "計算最佳色彩與剪裁搭配...",
  "即將完成專屬改造指南 ✨"
];

export default function LoadingPage() {
  const router = useRouter();
  const [textIndex, setTextIndex] = useState(0);

  useEffect(() => {
    // Rotate text every 800ms
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev < loadingTexts.length - 1 ? prev + 1 : prev));
    }, 800);

    // Redirect to report after 3.5 seconds
    const timeout = setTimeout(() => {
      router.push("/report");
    }, 3500);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [router]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 bg-gray-900 text-white animate-fade-in relative overflow-hidden">
      
      {/* Background Pulse Effects */}
      <div className="absolute inset-0 flex items-center justify-center opacity-30">
        <div className="w-72 h-72 bg-emerald-500 rounded-full blur-[120px] animate-pulse-glow"></div>
        <div className="w-56 h-56 bg-amber-400 rounded-full blur-[100px] absolute mix-blend-screen animate-float-fast delay-500"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center space-y-10 max-w-xs text-center animate-fade-in-up">
        
        {/* Animated Icon Area */}
        <div className="relative">
          <div className="absolute inset-0 border-4 border-emerald-400/40 rounded-full animate-ping"></div>
          <div className="w-28 h-28 bg-gray-800/80 backdrop-blur-xl rounded-full border border-gray-600 flex items-center justify-center shadow-[0_0_40px_rgba(16,185,129,0.5)] relative z-10 animate-pulse-glow">
            {textIndex % 2 === 0 ? (
              <ScanSearchIcon className="w-12 h-12 text-emerald-400 animate-bounce" />
            ) : (
              <SparklesIcon className="w-12 h-12 text-amber-400 animate-spin" style={{ animationDuration: '3s' }} />
            )}
          </div>
          <Loader2Icon className="w-36 h-36 text-emerald-500/50 animate-spin absolute -top-4 -left-4 -z-1" style={{ animationDuration: '2s' }} />
        </div>

        {/* Dynamic Text */}
        <div className="space-y-3">
          <h2 className="text-xl font-bold tracking-wide animate-fade-in">
            {loadingTexts[textIndex]}
          </h2>
          <div className="w-full bg-gray-800 rounded-full h-1.5 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-emerald-500 to-amber-500 h-1.5 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${((textIndex + 1) / loadingTexts.length) * 100}%` }}
            ></div>
          </div>
        </div>

      </div>
    </div>
  );
}
