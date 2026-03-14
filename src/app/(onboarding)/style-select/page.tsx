"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { styles } from "@/mocks/styles";
import { CheckCircle2Icon, ChevronLeftIcon } from "lucide-react";

export default function StyleSelectPage() {
  const router = useRouter();
  const [selectedStyleId, setSelectedStyleId] = useState<string | null>(null);

  const handleNext = () => {
    if (selectedStyleId) {
      // In a real app we'd save this to Context or API
      router.push("/profile-input");
    }
  };

  return (
    <div className="flex flex-col min-h-screen px-6 pt-12 pb-24 bg-white animate-fade-in relative">
      <button 
        onClick={() => router.back()} 
        className="absolute top-6 left-4 p-2 text-gray-400 hover:text-gray-900 transition-colors z-10"
      >
        <ChevronLeftIcon className="w-8 h-8" />
      </button>
      
      <div className="space-y-2 mb-8 text-center mt-6 animate-fade-in-up">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">選擇你想成為的模樣</h1>
        <p className="text-sm text-gray-500">
          AI 將根據你的選擇，量身打造專屬的造型指南
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 flex-1 content-start perspective-1000">
        {styles.map((style, index) => {
          const isSelected = selectedStyleId === style.id;
          return (
            <div
              key={style.id}
              onClick={() => setSelectedStyleId(style.id)}
              className={`relative cursor-pointer rounded-2xl overflow-hidden aspect-[4/5] shadow-sm transition-all duration-500 animate-slide-up transform-gpu ${
                isSelected 
                  ? "ring-4 ring-emerald-500 ring-offset-2 scale-100 shadow-[0_10px_30px_rgba(16,185,129,0.4)] z-10" 
                  : "ring-1 ring-gray-200 hover:shadow-xl hover:scale-[1.03] hover:-translate-y-1 hover:ring-emerald-300 opacity-90 hover:opacity-100"
              }`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <Image 
                src={style.imageUrl} 
                alt={style.name} 
                fill 
                className="object-cover transition-transform duration-700 hover:scale-110"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              
              {/* Gradient overlay for text legibility */}
              <div className="absolute inset-x-0 bottom-0 py-4 px-3 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-white font-semibold flex items-center gap-2">
                  {style.name}
                </p>
              </div>

              {/* Selection Indicator */}
              {isSelected && (
                <div className="absolute top-3 right-3 bg-white rounded-full text-emerald-600 shadow-sm animate-bounce-in">
                  <CheckCircle2Icon className="w-6 h-6" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-4 bg-white/70 backdrop-blur-xl border-t border-white/50 pb-8 z-50">
        <button
          onClick={handleNext}
          disabled={!selectedStyleId}
          className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-300 active:scale-[0.98] relative overflow-hidden ${
            selectedStyleId 
              ? "bg-gray-900 text-white hover:bg-black shadow-[0_10px_25px_rgba(17,24,39,0.5)] hover:-translate-y-1" 
              : "bg-gray-200 text-gray-400 cursor-not-allowed shadow-none"
          }`}
        >
          {selectedStyleId && <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>}
          <span className="relative">下一步</span>
        </button>
      </div>
    </div>
  );
}
