import { uid } from './garments'
import { stickerSVG } from '../utils/stickers'

const L = (over) => ({
  id: uid(),
  x: 50,
  y: 50,
  rot: 0,
  opacity: 0.95,
  effect: 'none',
  ...over,
})

export const TRENDING = [
  {
    id: 'oversized-back',
    name: 'Oversized Back Print',
    tag: 'Back print',
    garment: 'oversize',
    color: 'black',
    build: () => ({
      garment: 'oversize',
      color: 'black',
      side: 'back',
      aiPrompt: 'Oversized back print',
      background: 'studio',
      layers: {
        front: [],
        back: [
          L({ kind: 'text', text: 'STREET', font: 'Anton', size: 13, color: '#FFFFFF', curve: true, y: 30, outline: true, outlineColor: '#8B5CF6', effect: 'puff' }),
          L({ kind: 'text', text: 'WORLDWIDE', font: 'Bebas Neue', size: 5.5, color: '#D4FF3F', y: 46 }),
          L({ kind: 'sticker', src: stickerSVG('star', '#D4FF3F'), w: 14, y: 58 }),
        ],
      },
    }),
  },
  {
    id: 'washed-vintage',
    name: 'Washed Vintage',
    tag: 'Vintage',
    garment: 'tshirt',
    color: 'beige',
    build: () => ({
      garment: 'tshirt',
      color: 'beige',
      side: 'front',
      aiPrompt: 'Washed vintage sunset',
      background: 'studio',
      layers: {
        front: [
          L({ kind: 'sticker', src: stickerSVG('sunburst', '#B4452F'), w: 30, y: 40, effect: 'distressed' }),
          L({ kind: 'text', text: 'SINCE 1999', font: 'Archivo Black', size: 6.5, color: '#5E1F2E', y: 58, effect: 'washed' }),
          L({ kind: 'text', text: 'WORLD TOUR', font: 'Bebas Neue', size: 3.6, color: '#5E1F2E', y: 65, effect: 'washed' }),
        ],
        back: [],
      },
    }),
  },
  {
    id: 'anime-streetwear',
    name: 'Anime Streetwear',
    tag: 'Anime',
    garment: 'tshirt',
    color: 'black',
    build: () => ({
      garment: 'tshirt',
      color: 'black',
      side: 'front',
      aiPrompt: 'Anime mecha rising',
      background: 'studio',
      layers: {
        front: [
          L({ kind: 'text', text: '東京', font: 'Noto Sans Bengali', size: 15, color: '#D4FF3F', outline: true, outlineColor: '#0A0A0A', y: 42, effect: 'puff' }),
          L({ kind: 'sticker', src: stickerSVG('lightning', '#8B5CF6'), w: 16, y: 62 }),
          L({ kind: 'text', text: 'MECHA CLUB', font: 'Bebas Neue', size: 4, color: '#FFFFFF', y: 70 }),
        ],
        back: [],
      },
    }),
  },
  {
    id: 'bangla-type',
    name: 'Bangla Typography',
    tag: 'Bangla',
    garment: 'oversize',
    color: 'white',
    build: () => ({
      garment: 'oversize',
      color: 'white',
      side: 'front',
      aiPrompt: 'ঢাকার স্ট্রিট কালচার',
      background: 'studio',
      layers: {
        front: [
          L({ kind: 'text', text: 'ঢাকা', font: 'Noto Sans Bengali', size: 17, color: '#8B5CF6', y: 42 }),
          L({ kind: 'text', text: 'স্ট্রিট কালচার', font: 'Hind Siliguri', size: 5, color: '#0A0A0A', y: 60 }),
          L({ kind: 'sticker', src: stickerSVG('flame', '#D4FF3F'), w: 10, y: 60, x: 72 }),
        ],
        back: [],
      },
    }),
  },
  {
    id: 'y2k',
    name: 'Y2K',
    tag: 'Y2K',
    garment: 'tshirt',
    color: 'lavender',
    build: () => ({
      garment: 'tshirt',
      color: 'lavender',
      side: 'front',
      aiPrompt: 'Y2K star girl energy',
      background: 'studio',
      layers: {
        front: [
          L({ kind: 'text', text: 'Y2K', font: 'Archivo Black', size: 12, color: '#FFFFFF', outline: true, outlineColor: '#8B5CF6', y: 44 }),
          L({ kind: 'sticker', src: stickerSVG('star', '#D4FF3F'), w: 12, y: 58, x: 38 }),
          L({ kind: 'sticker', src: stickerSVG('smiley', '#FFFFFF'), w: 10, y: 58, x: 62 }),
        ],
        back: [],
      },
    }),
  },
  {
    id: 'retro-football',
    name: 'Retro Football',
    tag: 'Retro',
    garment: 'tshirt',
    color: 'maroon',
    build: () => ({
      garment: 'tshirt',
      color: 'maroon',
      side: 'front',
      aiPrompt: 'Vintage football club 1972',
      background: 'studio',
      layers: {
        front: [
          L({ kind: 'text', text: 'FOOTBALL CLUB', font: 'Archivo Black', size: 5.5, color: '#F2E3C6', curve: true, y: 34, effect: 'distressed' }),
          L({ kind: 'sticker', src: stickerSVG('lightning', '#D4FF3F'), w: 18, y: 48, effect: 'distressed' }),
          L({ kind: 'text', text: 'EST. 1972', font: 'Bebas Neue', size: 4.5, color: '#D4FF3F', y: 60, effect: 'distressed' }),
        ],
        back: [],
      },
    }),
  },
]

export function makeDesign(name, partial) {
  return {
    id: uid(),
    name,
    createdAt: Date.now(),
    aiPrompt: '',
    bgColor: '#141416',
    brand: { show: false, text: 'THREADLAB' },
    ...partial,
  }
}

// Seed designs shown in "My Designs" on first launch
export function seedDesigns() {
  const t = TRENDING
  return [
    makeDesign('Tokyo Drift Tee', t[2].build()),
    makeDesign('Dhaka Street Oversized', t[3].build()),
    makeDesign('Golden Era Vintage', t[1].build()),
  ].map((d, i) => ({ ...d, createdAt: Date.now() - (i + 1) * 86400000 }))
}
