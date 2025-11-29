import { Product } from './types';

export const FEATURES = [
  {
    title: "Premium Quality You Can Feel",
    description: "Har piece handcrafted hai, high-grade resin se bana, long-lasting shine aur scratch-resistant finish ke saath.",
    icon: "gem"
  },
  {
    title: "100% Handmade With Love",
    description: "Every creation is made carefully detail, passion aur perfection ka mix.",
    icon: "heart"
  },
  {
    title: "Safe & Skin-Friendly Products",
    description: "Hypoallergenic materials use hote hain, jisse earrings aur bracelets bilkul safe aur comfortable hote hain.",
    icon: "shield"
  },
  {
    title: "Custom Designs That Reflect You",
    description: "Name, alphabet, colors, glitter, flowers – bilkul waise jaisa tum chaho. Pure personalization.",
    icon: "star"
  }
];

export const PRODUCTS: Product[] = [
  // Earrings
  { id: 1, name: "Floral Resin Drop Earrings", price: 499, category: "earring", description: "Real pressed flowers preserved in crystal clear resin.", image: "https://picsum.photos/seed/earring1/500/500" },
  { id: 2, name: "Gold Flake Royal Studs", price: 299, category: "earring", description: "Elegant gold flakes embedded in black resin.", image: "https://picsum.photos/seed/earring2/500/500" },
  { id: 3, name: "Ocean Blue Danglers", price: 549, category: "earring", description: "Ocean inspired blue waves captured in resin.", image: "https://picsum.photos/seed/earring3/500/500" },
  { id: 4, name: "Pink Rose Petal Hoops", price: 399, category: "earring", description: "Soft pink petals in a classic hoop design.", image: "https://picsum.photos/seed/earring4/500/500" },

  // Bracelets
  { id: 5, name: "Custom Name Bracelet", price: 699, category: "bracelet", description: "Personalized with your name in gold letters.", image: "https://picsum.photos/seed/bracelet1/500/500" },
  { id: 6, name: "Lavender Dream Cuff", price: 599, category: "bracelet", description: "Dried lavender flowers in a sturdy resin cuff.", image: "https://picsum.photos/seed/bracelet2/500/500" },
  { id: 7, name: "Galaxy Swirl Bracelet", price: 449, category: "bracelet", description: "Cosmic glitter swirls for a magical look.", image: "https://picsum.photos/seed/bracelet3/500/500" },

  // Keychains
  { id: 8, name: "Alphabet Initial Keychain", price: 199, category: "keychain", description: "Your initial with custom glitter and tassels.", image: "https://picsum.photos/seed/keychain1/500/500" },
  { id: 9, name: "Photo Memory Keychain", price: 249, category: "keychain", description: "Carry your favorite memory with you always.", image: "https://picsum.photos/seed/keychain2/500/500" },
  { id: 10, name: "Butterfly Charm Keyring", price: 149, category: "keychain", description: "Cute butterfly charms in pastel colors.", image: "https://picsum.photos/seed/keychain3/500/500" },

  // DIY Art
  { id: 11, name: "Resin Coaster Set (4pcs)", price: 899, category: "diy_art", description: "Handmade coasters to elevate your dining table.", image: "https://picsum.photos/seed/diy1/500/500" },
  { id: 12, name: "Custom Floral Bookmark", price: 129, category: "diy_art", description: "Floral bookmarks for book lovers.", image: "https://picsum.photos/seed/diy2/500/500" },
  { id: 13, name: "Geode Art Wall Piece", price: 2499, category: "diy_art", description: "Luxurious wall art mimicking natural agate.", image: "https://picsum.photos/seed/diy3/500/500" },
];