export interface Product {
  id: number;
  name: string;
  price: number;
  category: 'earring' | 'bracelet' | 'keychain' | 'diy_art';
  image: string;
  description: string;
}

export interface NavItem {
  label: string;
  path: string;
}

export const WHATSAPP_NUMBER = "917651971752"; 
export const INSTAGRAM_LINK = "https://www.instagram.com/khushitya_art/?igsh=bm1wOHhsY3dxbGZt";

export const CATEGORIES = [
  { id: 'earring', name: 'Earrings', image: 'https://picsum.photos/seed/jewel1/600/800' },
  { id: 'bracelet', name: 'Bracelets', image: 'https://picsum.photos/seed/jewel2/600/800' },
  { id: 'keychain', name: 'Keychains', image: 'https://picsum.photos/seed/jewel3/600/800' },
  { id: 'diy_art', name: 'DIY Art', image: 'https://picsum.photos/seed/jewel4/600/800' },
];