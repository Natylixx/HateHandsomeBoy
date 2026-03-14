export interface BrandItem {
  id: string;
  brand: "ZARA" | "GU";
  name: string;
  price: number;
  imageUrl: string;
  color: string;
}

export interface AIReportData {
  hairStyle: { title: string; description: string; imageUrl: string };
  makeup: { title: string; description: string; imageUrl: string };
  outfit: {
    lookbookImageUrl: string;
    items: BrandItem[];
  };
}

export const reportData: AIReportData = {
  hairStyle: {
    title: "日系空氣感微捲",
    description: "具有自然透明感的微捲層次，空氣感十足。使用輕盈感髮蠟抓出線條，打造隨興不造作的日系氛圍。",
    imageUrl: "/japanese_hairstyle_1773470217201.png",
  },
  makeup: {
    title: "日系無暇修容",
    description: "強調極致透明感的乾淨底妝，修剪出自然俐落的眉型，搭配無色潤唇膏，展現高級日系質感。",
    imageUrl: "/japanese_makeup_1773470234155.png",
  },
  outfit: {
    lookbookImageUrl: "https://images.unsplash.com/photo-1512411681283-f363c4676100?w=600&h=800&fit=crop&q=80",
    items: [
      {
        id: "item-1",
        brand: "GU",
        name: "寬版休閒西裝夾克",
        price: 1490,
        imageUrl: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=200&h=200&fit=crop&q=80",
        color: "深灰",
      },
      {
        id: "item-2",
        brand: "ZARA",
        name: "紋理針織短袖 POLO 衫",
        price: 1290,
        imageUrl: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=200&h=200&fit=crop&q=80",
        color: "米白",
      },
      {
        id: "item-3",
        brand: "GU",
        name: "九分氣球褲",
        price: 990,
        imageUrl: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=200&h=200&fit=crop&q=80",
        color: "黑色",
      },
    ],
  },
};
