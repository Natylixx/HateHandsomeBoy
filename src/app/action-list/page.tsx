"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { initialActionItems, ActionItem } from "@/mocks/actionItems";
import { CheckCircle2Icon, CircleIcon, SparklesIcon, CalendarDaysIcon, ChevronLeftIcon } from "lucide-react";
import Link from "next/link";

export default function ActionListPage() {
  const router = useRouter();
  const [items, setItems] = useState<ActionItem[]>(initialActionItems);

  const handleToggle = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isCompleted: !item.isCompleted } : item
      )
    );
  };

  const isAllDone = useMemo(() => items.every((item) => item.isCompleted), [items]);

  const shoppingItems = items.filter((item) => item.category === "shopping");
  const prepItems = items.filter((item) => item.category === "preparation");

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pb-24">
      {/* Sticky Top Header */}
      <div className="sticky top-0 z-20 bg-white/80 backdrop-blur-md px-6 py-4 shadow-sm border-b border-gray-100 flex items-center justify-between gap-4">
        <button 
          onClick={() => router.back()} 
          className="p-2 -ml-2 text-gray-400 hover:text-gray-900 transition-colors"
        >
          <ChevronLeftIcon className="w-7 h-7" />
        </button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-900">約會準備急救包</h1>
          <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
            <CalendarDaysIcon className="w-4 h-4" />
            距離約會還有 2 天
          </p>
        </div>
        
        {isAllDone && (
          <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center animate-bounce shadow-sm">
            <SparklesIcon className="w-6 h-6" />
          </div>
        )}
      </div>

      <div className="flex-1 p-6 space-y-8 animate-fade-in relative">
        
        {/* All Done Celebration Overlay */}
        {isAllDone && (
           <div className="bg-gradient-to-r from-emerald-500 to-amber-500 rounded-2xl p-6 text-white shadow-xl shadow-emerald-200 animate-slide-up mb-8">
             <h2 className="text-xl font-bold flex items-center gap-2">
               <SparklesIcon className="w-6 h-6" />
               你今天超棒！
             </h2>
             <p className="mt-2 text-indigo-50 leading-relaxed text-sm">
               所有的準備清單都打卡完成了！請保持輕鬆愉快的心情，自信的赴約吧。明天繼續保持！
             </p>
           </div>
        )}

        {/* Shopping Tasks Section */}
        {shoppingItems.length > 0 && (
          <section className="space-y-4 animate-slide-up" style={{ animationDelay: '100ms' }}>
            <div className="flex items-center gap-2">
               <span className="w-8 h-8 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center font-bold text-sm shadow-inner">1</span>
               <h2 className="text-lg font-bold text-gray-800 tracking-tight">今日購物清單</h2>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm shadow-gray-200/50">
              {shoppingItems.map((item, index) => (
                <ChecklistItem 
                  key={item.id} 
                  item={item} 
                  onToggle={() => handleToggle(item.id)} 
                  isLast={index === shoppingItems.length - 1} 
                />
              ))}
            </div>
          </section>
        )}

        {/* Preparation Tasks Section */}
        {prepItems.length > 0 && (
          <section className="space-y-4 animate-slide-up" style={{ animationDelay: '250ms' }}>
            <div className="flex items-center gap-2">
               <span className="w-8 h-8 rounded-full bg-stone-100 text-stone-600 flex items-center justify-center font-bold text-sm shadow-inner">2</span>
               <h2 className="text-lg font-bold text-gray-800 tracking-tight">打理與保養</h2>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm shadow-gray-200/50">
              {prepItems.map((item, index) => (
                <ChecklistItem 
                  key={item.id} 
                  item={item} 
                  onToggle={() => handleToggle(item.id)} 
                  isLast={index === prepItems.length - 1} 
                />
              ))}
            </div>
          </section>
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-4 bg-white/70 backdrop-blur-xl pb-8 z-50">
        <Link
          href="/"
          className="w-full py-4 rounded-xl font-bold text-lg border-2 border-gray-300 text-gray-500 hover:bg-gray-100 hover:text-gray-900 flex items-center justify-center transition-all duration-300 active:scale-[0.98]"
        >
          回到首頁重新診斷
        </Link>
      </div>

    </div>
  );
}

// Sub-component for individual list items
function ChecklistItem({ item, onToggle, isLast }: { item: ActionItem, onToggle: () => void, isLast: boolean }) {
  return (
    <div 
      onClick={onToggle}
      className={`flex items-start gap-4 p-4 cursor-pointer transition-colors hover:bg-gray-50 ${!isLast ? 'border-b border-gray-100' : ''}`}
    >
      <div className="mt-0.5 flex-shrink-0">
        {item.isCompleted ? (
          <CheckCircle2Icon className="w-6 h-6 text-emerald-600 animate-bounce-in" />
        ) : (
          <CircleIcon className="w-6 h-6 text-gray-300" />
        )}
      </div>
      <div className="flex-1">
        <p className={`text-base leading-relaxed transition-all duration-300 ${item.isCompleted ? 'text-gray-400 line-through' : 'text-gray-800 font-medium'}`}>
          {item.title}
        </p>
      </div>
    </div>
  );
}
