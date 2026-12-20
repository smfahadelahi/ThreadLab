// Garments, colors, print areas, backgrounds and fonts

export const GARMENTS = {
  tshirt: {
    id: 'tshirt',
    name: 'T-Shirt',
    price: 14.99,
    img: { front: '/assets/tee-front.png', back: '/assets/tee-back.png' },
    aspect: { front: 1100 / 1066, back: 1100 / 1073 },
  },
  oversize: {
    id: 'oversize',
    name: 'Oversized Tee',
    price: 18.99,
    img: { front: '/assets/oversize-front.png', back: '/assets/tee-back.png' },
    aspect: { front: 1100 / 917, back: 1100 / 1073 },
  },
  hoodie: {
    id: 'hoodie',
    name: 'Hoodie',
    price: 29.99,
    img: { front: '/assets/hoodie-front.png', back: '/assets/hoodie-back.png' },
    aspect: { front: 1001 / 1100, back: 884 / 1100 },
  },
  sweatshirt: {
    id: 'sweatshirt',
    name: 'Sweatshirt',
    price: 24.99,
    img: { front: '/assets/sweatshirt-front.png', back: '/assets/hoodie-back.png' },
    aspect: { front: 1075 / 1100, back: 884 / 1100 },
  },
  cap: {
    id: 'cap',
    name: 'Cap',
    price: 19.99,
    img: { front: '/assets/cap-front.png', back: '/assets/cap-front.png' },
    aspect: { front: 1100 / 777, back: 1100 / 777 },
  },
}

export const GARMENT_LIST = Object.values(GARMENTS)

// Print areas are fractions (percent) of the garment image box: {x,y} = center, {w,h} size
export const PRINT_AREAS = {
  tshirt: {
    front: {
      chest: { x: 50, y: 33, w: 27, h: 24 },
      pocket: { x: 36, y: 38, w: 16, h: 17 },
      full: { x: 50, y: 48, w: 54, h: 58 },
    },
    back: {
      chest: { x: 50, y: 30, w: 27, h: 24 },
      full: { x: 50, y: 46, w: 54, h: 58 },
    },
  },
  oversize: {
    front: {
      chest: { x: 50, y: 34, w: 26, h: 22 },
      pocket: { x: 36, y: 38, w: 15, h: 16 },
      full: { x: 50, y: 50, w: 56, h: 58 },
    },
    back: {
      chest: { x: 50, y: 30, w: 26, h: 22 },
      full: { x: 50, y: 46, w: 56, h: 58 },
    },
  },
  hoodie: {
    front: {
      chest: { x: 50, y: 36, w: 25, h: 20 },
      pocket: { x: 50, y: 62, w: 34, h: 22 },
      full: { x: 50, y: 48, w: 46, h: 48 },
    },
    back: {
      chest: { x: 50, y: 32, w: 25, h: 20 },
      full: { x: 50, y: 48, w: 46, h: 50 },
    },
  },
  sweatshirt: {
    front: {
      chest: { x: 50, y: 34, w: 26, h: 22 },
      pocket: { x: 36, y: 38, w: 16, h: 17 },
      full: { x: 50, y: 48, w: 50, h: 54 },
    },
    back: {
      chest: { x: 50, y: 30, w: 26, h: 22 },
      full: { x: 50, y: 46, w: 50, h: 56 },
    },
  },
  cap: {
    front: {
      chest: { x: 50, y: 52, w: 26, h: 20 },
      pocket: { x: 50, y: 52, w: 26, h: 20 },
      full: { x: 50, y: 52, w: 40, h: 32 },
    },
    back: {
      chest: { x: 50, y: 52, w: 26, h: 20 },
      full: { x: 50, y: 52, w: 40, h: 32 },
    },
  },
}

export const COLORS = [
  { id: 'black', name: 'Black', hex: '#1B1B1F', filter: 'brightness(0.27) contrast(1.08)', dark: true },
  { id: 'white', name: 'White', hex: '#F2F1EC', filter: 'brightness(0.98)', dark: false },
  { id: 'beige', name: 'Beige', hex: '#D8C39A', filter: 'sepia(0.62) saturate(0.8) hue-rotate(-8deg) brightness(0.9)', dark: false },
  { id: 'grey', name: 'Washed Grey', hex: '#9B9B98', filter: 'grayscale(0.85) brightness(0.72)', dark: false },
  { id: 'lavender', name: 'Lavender', hex: '#C4B5E8', filter: 'sepia(1) saturate(2) hue-rotate(200deg) brightness(0.9)', dark: false },
  { id: 'olive', name: 'Olive', hex: '#6E7448', filter: 'sepia(1) saturate(2) hue-rotate(15deg) brightness(0.5)', dark: true },
  { id: 'maroon', name: 'Maroon', hex: '#5E1F2E', filter: 'sepia(1) saturate(2) brightness(0.6) hue-rotate(-65deg)', dark: true },
]

export const BACKGROUNDS = [
  { id: 'studio', name: 'Studio White', type: 'css' },
  { id: 'window', name: 'Window Shadow', type: 'img', src: '/assets/bg-window.jpg' },
  { id: 'palm', name: 'Palm Leaf Shadow', type: 'img', src: '/assets/bg-palm.jpg' },
  { id: 'street', name: 'Street Wall', type: 'img', src: '/assets/bg-street.jpg' },
  { id: 'color', name: 'Plain Color', type: 'color' },
]

export const FONTS = [
  { id: 'Space Grotesk', label: 'Space Grotesk', weight: 700 },
  { id: 'Archivo Black', label: 'Archivo Black', weight: 400 },
  { id: 'Anton', label: 'Anton', weight: 400 },
  { id: 'Bebas Neue', label: 'Bebas Neue', weight: 400 },
  { id: 'Inter', label: 'Inter', weight: 800 },
  { id: 'Hind Siliguri', label: 'Hind Siliguri', weight: 700 },
  { id: 'Noto Sans Bengali', label: 'Noto Bengali', weight: 700 },
]

export const STICKERS = [
  { id: 'star', name: 'Star' },
  { id: 'flame', name: 'Flame' },
  { id: 'smiley', name: 'Smiley' },
  { id: 'car', name: 'Car' },
  { id: 'mascot', name: 'Mascot' },
  { id: 'lightning', name: 'Lightning' },
  { id: 'sunburst', name: 'Sunburst' },
  { id: 'skull', name: 'Skull' },
]

export const EFFECTS = [
  { id: 'none', name: 'None' },
  { id: 'puff', name: 'Puff Print' },
  { id: 'embroidery', name: 'Embroidery' },
  { id: 'distressed', name: 'Distressed' },
  { id: 'washed', name: 'Washed' },
]

export const PLACEMENTS = [
  { id: 'chest', name: 'Center Chest' },
  { id: 'pocket', name: 'Left Pocket' },
  { id: 'full', name: 'Full Front' },
  { id: 'back', name: 'Big Back Print' },
]

export const AI_STYLES = ['Anime', 'Vintage', 'Y2K', 'Minimal', 'Bangla', 'Streetwear']

export const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4)
