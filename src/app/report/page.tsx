"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { reportData, BrandItem } from "@/mocks/reportData";
import { ScissorsIcon, SparklesIcon, ShirtIcon, ChevronRightIcon, ShoppingBagIcon, ChevronLeftIcon } from "lucide-react";

export default function ReportPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"hair" | "makeup" | "outfit">("outfit");
  const data = reportData;

  const tabs = [
    { id: "outfit", label: "穿搭", icon: ShirtIcon },
    { id: "hair", label: "髮型", icon: ScissorsIcon },
    { id: "makeup", label: "理容", icon: SparklesIcon },
  ] as const;

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pb-24 relative">
      <button 
        onClick={() => router.back()} 
        className="absolute top-6 left-4 p-2 text-white/80 hover:text-white bg-black/20 hover:bg-black/40 rounded-full transition-colors z-30 backdrop-blur-md"
      >
        <ChevronLeftIcon className="w-6 h-6" />
      </button>

      {/* Hero Header */}
      <div className="relative w-full h-64 bg-gray-900">
        <Image 
          src={data.outfit.lookbookImageUrl} 
          alt="Style Hero" 
          fill 
          className="object-cover opacity-60"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-6 w-full">
          <div className="inline-block px-3 py-1 bg-emerald-500/20 text-emerald-200 border border-emerald-500/30 rounded-full text-xs font-bold mb-3 backdrop-blur-sm">
            匹配度 95%
          </div>
          <h1 className="text-3xl font-extrabold text-white">您的專屬改造報告</h1>
          <p className="text-gray-300 text-sm mt-1">日系質感微正式 (Smart Casual)</p>
        </div>
      </div>

      {/* Sticky Tabs */}
      <div className="sticky top-0 z-20 bg-white/70 backdrop-blur-xl border-b border-gray-200/50 px-4 py-3 flex justify-between gap-2 shadow-sm animate-slide-in-right">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 ${
                isActive 
                ? "bg-gray-900 text-white shadow-[0_4px_15px_rgba(17,24,39,0.3)] scale-[1.02]" 
                : "bg-gray-100/80 text-gray-500 hover:bg-gray-200 hover:text-gray-900"
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* Content Area */}
      <div className="flex-1 p-6 animate-fade-in">
        
        {activeTab === "hair" && (
          <div className="space-y-6 animate-slide-up">
            <div className="relative aspect-square rounded-2xl overflow-hidden shadow-lg border border-gray-100">
              <Image src={data.hairStyle.imageUrl} alt="Hair Style" fill className="object-cover" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{data.hairStyle.title}</h2>
              <p className="mt-3 text-gray-600 leading-relaxed bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                {data.hairStyle.description}
              </p>
            </div>
          </div>
        )}

        {activeTab === "makeup" && (
          <div className="space-y-6 animate-slide-up">
            <div className="relative aspect-square rounded-2xl overflow-hidden shadow-lg border border-gray-100">
              <Image src={data.makeup.imageUrl} alt="Makeup" fill className="object-cover" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{data.makeup.title}</h2>
              <p className="mt-3 text-gray-600 leading-relaxed bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                {data.makeup.description}
              </p>
            </div>
          </div>
        )}

        {activeTab === "outfit" && (
          <div className="space-y-6 animate-slide-up">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">品牌快買清單</h2>
              <span className="text-xs font-semibold text-gray-500 bg-gray-200 px-2 py-1 rounded-md">Total: NT$ 3,770</span>
            </div>
            
            <div className="space-y-4">
              {data.outfit.items.map((item: BrandItem, index: number) => (
                <div 
                  key={item.id} 
                  className="flex bg-white rounded-2xl p-3 border border-gray-100 shadow-sm gap-4 transition-transform duration-300 hover:scale-[1.02] hover:shadow-md animate-slide-in-right"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className="relative w-24 h-28 rounded-xl overflow-hidden flex-shrink-0 bg-gray-50 border border-gray-100">
                    <Image src={item.imageUrl} alt={item.name} fill className="object-cover mix-blend-multiply transition-transform duration-500 hover:scale-110" />
                  </div>
                  <div className="flex flex-col justify-center flex-1 py-1">
                    <span className="text-xs font-bold text-emerald-600 bg-emerald-50 self-start px-2 py-0.5 rounded uppercase tracking-wider mb-1 ring-1 ring-emerald-500/20">
                      {item.brand}
                    </span>
                    <h3 className="font-semibold text-gray-900 leading-tight pr-2">{item.name}</h3>
                    <p className="text-sm text-gray-500 mt-1">顏色: {item.color}</p>
                    <div className="mt-auto font-bold text-gray-900 flex items-center justify-between">
                      NT$ {item.price.toLocaleString()}
                      <button className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-600 hover:bg-gray-900 hover:text-white transition-colors duration-300">
                        <ShoppingBagIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-4 bg-gradient-to-t from-gray-50 via-gray-50 to-transparent pt-12 z-50">
        <Link
          href="/action-list"
          className="group w-full flex items-center justify-center gap-2 py-4 rounded-xl font-bold text-lg bg-emerald-600 text-white shadow-[0_10px_25px_rgba(16,185,129,0.5)] hover:bg-emerald-700 hover:-translate-y-1 transition-all duration-300 active:scale-[0.98] relative overflow-hidden"
        >
          <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
          <span className="relative flex items-center gap-2">
            生成約會準備清單
            <ChevronRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </span>
        </Link>
      </div>
    </div>
  );
}
