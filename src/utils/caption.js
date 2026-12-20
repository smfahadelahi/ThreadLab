// Local product copy generator for the export pack (name, captions, price, hashtags)
import { GARMENTS, COLORS } from '../data/garments'

const NAME_BANK = {
  Vintage: ['Golden Era', 'Sunset Archive', 'Retro District', 'Faded Glory'],
  Anime: ['Neo Tokyo', 'Mecha Rising', 'Star Ronin', 'Tokyo Drift Club'],
  Y2K: ['Cyber Pop', 'Millennium Girl', 'Chrome Hearts', 'Digital Dream'],
  Minimal: ['Form Study', 'Mono Line', 'Studio Object', 'Quiet Type'],
  Bangla: ['ঢাকা দিশারি', 'নদীর পার', 'স্ট্রিট প্রিন্ট', 'বাংলা বোল্ড'],
  Streetwear: ['Block Order', 'Concrete Club', 'Night Market', 'Southside'],
}

const EN_CAPTIONS = [
  (n, g) => `The ${n} ${g} is built for daily rotation. Heavyweight cotton, boxy fit, print that survives every wash.`,
  (n, g) => `Meet the ${n} ${g} — designed on ThreadLab, made to sell out. Limited run, no restock.`,
  (n, g) => `${n} ${g}. Premium fabric, gallery-grade print, street-ready silhouette.`,
]

const BN_CAPTIONS = [
  (n, g) => `${n} — প্রিমিয়াম কটনের ${g}, প্রতিদিন পরার মতো আরামদায়ক ফিট। লিমিটেড রান, স্টক শেষ হলে আর আসবে না।`,
  (n, g) => `নতুন কালেকশন: ${n}। ThreadLab-এ ডিজাইন করা, সেলআউট করার জন্য তৈরি। অর্ডার করুন আগেই।`,
  (n, g) => `${n} ${g} — হালকা ও টেকসই কাপড়, প্রিন্ট যা ধোয়ার পরেও থেকে যায়।`,
]

const TAG_POOL = [
  '#streetwear', '#podbusiness', '#tshirtdesign', '#printondemand', '#streetwearbrand',
  '#tshirts', '#graphictee', '#streetwearfashion', '#tshirtstore', '#droppedesign',
  '#স্ট্রিটওয়্যার', '#ঢাকা', '#বাংলাদেশ', '#deshiwear', '#limitededition',
]

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]

export function generatePack(design, styleGuess = 'Streetwear') {
  const garment = GARMENTS[design.garment]
  const color = COLORS.find((c) => c.id === design.color)
  const nameBase = pick(NAME_BANK[styleGuess] || NAME_BANK.Streetwear)
  const name = `${nameBase} ${garment.name}`
  const price = (garment.price + (design.layers?.front?.length || design.layers?.back?.length ? 4 : 0) + 2).toFixed(2)
  const prompt = design.aiPrompt || ''
  const en = pick(EN_CAPTIONS)(nameBase, garment.name)
  const bn = pick(BN_CAPTIONS)(nameBase, garment.name)
  const tags = [...TAG_POOL].sort(() => Math.random() - 0.5).slice(0, 15)
  return {
    name,
    price: `$${price}`,
    priceNote: `Suggested — cost ~$${(garment.price * 0.45).toFixed(2)}/unit on print-on-demand`,
    en,
    bn,
    hashtags: tags.join(' '),
    colorName: color?.name,
  }
}
