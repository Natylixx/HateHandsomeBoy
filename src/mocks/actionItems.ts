export interface ActionItem {
  id: string;
  category: "shopping" | "preparation";
  title: string;
  isCompleted: boolean;
}

export const initialActionItems: ActionItem[] = [
  {
    id: "action-1",
    category: "shopping",
    title: "下班後去一趟 GU 試穿並購買黑色九分氣球褲",
    isCompleted: false,
  },
  {
    id: "action-2",
    category: "preparation",
    title: "理髮店將兩側頭髮推高修齊",
    isCompleted: false,
  },
  {
    id: "action-3",
    category: "preparation",
    title: "洗澡時徹底去角質",
    isCompleted: true,
  },
  {
    id: "action-4",
    category: "shopping",
    title: "線上挑選一件深藍色直筒九分褲",
    isCompleted: false,
  },
];
