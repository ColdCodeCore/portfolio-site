import { getBackgroundAssetPath, getTransparentIconPath } from "../utils/assetPaths";

export const portfolioHubIcons = {
  closed: getTransparentIconPath("怪物插畫8-1.png"),
  open: getTransparentIconPath("怪物插畫8-2.png"),
};

export const portfolioCategories = [
  {
    id: "narrative",
    label: "劇情片",
    background: getBackgroundAssetPath("怪物的家1.png"),
    menuIcon: getTransparentIconPath("怪物插畫1-1.png"),
    mascot: getTransparentIconPath("怪物插畫1-1.png"),
    orb: getTransparentIconPath("怪物光球1.png"),
    accent: "#ff78bc",
    tint: "rgba(109, 38, 65, 0.28)",
    works: [
      { id: "n1", title: "裂縫裡的月光", left: "17%", top: "35%", size: 98, delay: "0s" },
      { id: "n2", title: "遠方來信", left: "62%", top: "28%", size: 120, delay: "1.2s" },
      { id: "n3", title: "草地練習曲", left: "38%", top: "54%", size: 88, delay: "2.1s" },
    ],
  },
  {
    id: "promo",
    label: "宣傳片",
    background: getBackgroundAssetPath("怪物的家2.png"),
    menuIcon: getTransparentIconPath("怪物插畫2-1.png"),
    mascot: getTransparentIconPath("怪物插畫2-1.png"),
    orb: getTransparentIconPath("怪物光球2.png"),
    accent: "#6ee6ff",
    tint: "rgba(24, 77, 90, 0.24)",
    works: [
      { id: "p1", title: "星芒夏日計畫", left: "18%", top: "34%", size: 104, delay: "0.4s" },
      { id: "p2", title: "把訊息射進人群", left: "64%", top: "26%", size: 122, delay: "1.5s" },
      { id: "p3", title: "城市閃亮開場", left: "42%", top: "56%", size: 86, delay: "2.3s" },
    ],
  },
  {
    id: "documentary",
    label: "紀錄片",
    background: getBackgroundAssetPath("怪物的家3.png"),
    menuIcon: getTransparentIconPath("怪物插畫3-1.png"),
    mascot: getTransparentIconPath("怪物插畫3-1.png"),
    orb: getTransparentIconPath("怪物光球3.png"),
    accent: "#dbc58a",
    tint: "rgba(78, 68, 31, 0.24)",
    works: [
      { id: "d1", title: "標籤之外", left: "19%", top: "38%", size: 96, delay: "0.8s" },
      { id: "d2", title: "田野的回聲", left: "60%", top: "27%", size: 114, delay: "1.9s" },
      { id: "d3", title: "清晨之前", left: "39%", top: "57%", size: 88, delay: "2.7s" },
    ],
  },
  {
    id: "theatre",
    label: "劇場",
    background: getBackgroundAssetPath("怪物的家4.png"),
    menuIcon: getTransparentIconPath("怪物插畫4-1.png"),
    mascot: getTransparentIconPath("怪物插畫4-1.png"),
    orb: getTransparentIconPath("怪物光球4.png"),
    accent: "#c695ff",
    tint: "rgba(67, 31, 97, 0.28)",
    works: [
      { id: "t1", title: "幕前幕後", left: "17%", top: "37%", size: 100, delay: "0.3s" },
      { id: "t2", title: "角色換氣", left: "64%", top: "29%", size: 118, delay: "1.1s" },
      { id: "t3", title: "謝幕以後", left: "41%", top: "55%", size: 86, delay: "2.2s" },
    ],
  },
  {
    id: "photo",
    label: "平面攝影",
    background: getBackgroundAssetPath("怪物的家5.png"),
    menuIcon: getTransparentIconPath("怪物插畫5-1.png"),
    mascot: getTransparentIconPath("怪物插畫5-1.png"),
    orb: getTransparentIconPath("怪物光球5.png"),
    accent: "#d8ff57",
    tint: "rgba(72, 88, 24, 0.24)",
    works: [
      { id: "s1", title: "植物光箱", left: "18%", top: "36%", size: 94, delay: "0.5s" },
      { id: "s2", title: "肖像日照", left: "63%", top: "27%", size: 116, delay: "1.6s" },
      { id: "s3", title: "窗邊收藏", left: "40%", top: "56%", size: 84, delay: "2.4s" },
    ],
  },
];
