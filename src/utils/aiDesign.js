import { emblemSVG } from './stickers'
import { uid } from '../data/garments'

// Local "AI" design composer — builds real editable layers from a prompt + style chip.
const BANGLA_WORDS = ['ঢাকা', 'বাংলাদেশ', 'স্ট্রিট', 'আলো', 'প্রেম']
const EN_WORDS_POSITIVE = ['BOLD', 'RARE', 'ORIGINAL']

function wordsFrom(prompt) {
  return prompt
    .replace(/[^\p{L}\p{N} ]/gu, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 1)
    .slice(0, 4)
    .map((w) => w.toUpperCase())
}

function hasBangla(s) {
  return /[\u0980-\u09FF]/.test(s)
}

export function generateDesignLayers(prompt, style) {
  const layers = []
  const words = wordsFrom(prompt)
  const main = words[0] || (style === 'Bangla' ? 'ঢাকা' : 'THREADLAB')
  const sub = words[1] || null
  const isBangla = hasBangla(prompt) || style === 'Bangla'

  const base = {
    id: uid(),
    x: 50,
    y: 50,
    rot: 0,
    opacity: 0.95,
    effect: 'none',
  }

  if (style === 'Vintage') {
    layers.push({ ...base, id: uid(), kind: 'sticker', src: emblemSVG('vintage'), sticker: 'sunburst', w: 34, y: 46 })
    layers.push({
      ...base,
      id: uid(),
      kind: 'text',
      text: main,
      font: 'Archivo Black',
      size: 7,
      color: '#F2E3C6',
      outline: true,
      outlineColor: '#B4452F',
      curve: true,
      y: 42,
      effect: 'distressed',
    })
    if (sub)
      layers.push({ ...base, id: uid(), kind: 'text', text: sub, font: 'Bebas Neue', size: 4, color: '#E8B04B', y: 58, effect: 'distressed' })
  } else if (style === 'Anime') {
    layers.push({ ...base, id: uid(), kind: 'sticker', src: emblemSVG('anime'), sticker: 'lightning', w: 30, y: 48 })
    layers.push({
      ...base,
      id: uid(),
      kind: 'text',
      text: main,
      font: 'Anton',
      size: 11,
      color: '#D4FF3F',
      outline: true,
      outlineColor: '#0A0A0A',
      y: 42,
    })
    if (sub) layers.push({ ...base, id: uid(), kind: 'text', text: sub, font: 'Space Grotesk', size: 3.4, color: '#FFFFFF', y: 62 })
  } else if (style === 'Y2K') {
    layers.push({ ...base, id: uid(), kind: 'sticker', src: emblemSVG('y2k'), sticker: 'star', w: 28, y: 52 })
    layers.push({
      ...base,
      id: uid(),
      kind: 'text',
      text: main,
      font: 'Archivo Black',
      size: 9,
      color: '#C9C9FF',
      outline: true,
      outlineColor: '#8B5CF6',
      y: 44,
    })
  } else if (style === 'Minimal') {
    layers.push({
      ...base,
      id: uid(),
      kind: 'text',
      text: main,
      font: 'Space Grotesk',
      size: 5,
      color: '#FFFFFF',
      y: 48,
    })
    layers.push({ ...base, id: uid(), kind: 'text', text: (sub || 'EST. 2026').toLowerCase(), font: 'Space Grotesk', size: 2.6, color: '#9C9C9C', y: 56 })
  } else if (style === 'Bangla') {
    const banglaMain = prompt.match(/[\u0980-\u09FF]+/)?.[0] || BANGLA_WORDS[Math.floor(Math.random() * BANGLA_WORDS.length)]
    layers.push({
      ...base,
      id: uid(),
      kind: 'text',
      text: banglaMain,
      font: 'Noto Sans Bengali',
      size: 12,
      color: '#D4FF3F',
      outline: true,
      outlineColor: '#0A0A0A',
      y: 46,
    })
    layers.push({
      ...base,
      id: uid(),
      kind: 'text',
      text: (sub || 'স্ট্রিটওয়্যার').slice(0, 14),
      font: 'Hind Siliguri',
      size: 4.5,
      color: '#FFFFFF',
      y: 62,
    })
  } else {
    // Streetwear
    layers.push({ ...base, id: uid(), kind: 'sticker', src: emblemSVG('streetwear'), sticker: 'flame', w: 26, y: 62 })
    layers.push({
      ...base,
      id: uid(),
      kind: 'text',
      text: main,
      font: 'Anton',
      size: 10,
      color: '#FFFFFF',
      outline: true,
      outlineColor: '#0A0A0A',
      y: 42,
    })
    if (sub) layers.push({ ...base, id: uid(), kind: 'text', text: sub, font: 'Bebas Neue', size: 5, color: '#D4FF3F', y: 56 })
  }
  return layers
}

export const AI_EXAMPLES = [
  'Retro dragon over the city',
  'ঢাকার স্ট্রিট কালচার',
  'Y2K star girl energy',
  'Minimal mountain logo',
  'Vintage football club 1972',
  'Anime mecha rising',
]
