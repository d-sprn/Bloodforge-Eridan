// src/data/navIcons.ts
export interface NavIcon {
  path: string;
  label: { ru: string; en: string };
  imageUrl: string;
  prompt: string;
}

export const NAV_ICONS: NavIcon[] = [
  {
    path: '/premium',
    label: { ru: 'Магазин', en: 'Shop' },
    imageUrl: '/icons/nav-shop.png',
    prompt: 'modern lineage 2 dark fantasy shop icon, golden treasure chest with emerald glow and glowing runes, medieval fantasy market stall, thick black outlines, retro 2000s browser game style, isolated on black background, square 128x128 --ar 1:1 --stylize 140 --v 6',
  },
  {
    path: '/camp',
    label: { ru: 'Лагерь', en: 'Camp' },
    imageUrl: '/icons/nav-camp.png',
    prompt: 'modern lineage 2 dark fantasy camp icon, glowing campfire with tent and golden embers, dark forest background, thick black outlines, retro 2000s browser game style, isolated on black background, square 128x128 --ar 1:1 --stylize 140 --v 6',
  },
  {
    path: '/profile',
    label: { ru: 'Профиль', en: 'Profile' },
    imageUrl: '/icons/nav-profile.png',
    prompt: 'modern lineage 2 dark fantasy profile icon, golden knight helmet with emerald gem, medieval fantasy, thick black outlines, retro 2000s browser game style, isolated on black background, square 128x128 --ar 1:1 --stylize 140 --v 6',
  },
  {
    path: '/map',
    label: { ru: 'Карта', en: 'Map' },
    imageUrl: '/icons/nav-map.png',
    prompt: 'modern lineage 2 dark fantasy map icon, ancient parchment scroll with glowing emerald runes and golden paths, thick black outlines, retro 2000s browser game style, isolated on black background, square 128x128 --ar 1:1 --stylize 140 --v 6',
  },
];