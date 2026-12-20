import { GARMENTS, COLORS, PRINT_AREAS } from '../data/garments'

const imgCache = new Map()

export function loadImage(src) {
  if (imgCache.has(src)) return imgCache.get(src)
  const p = new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
  imgCache.set(src, p)
  return p
}

function coverDraw(ctx, img, x, y, w, h) {
  const ir = img.width / img.height
  const r = w / h
  let dw, dh, dx, dy
  if (ir > r) {
    dh = h
    dw = h * ir
    dx = x - (dw - w) / 2
    dy = y
  } else {
    dw = w
    dh = w / ir
    dx = x
    dy = y - (dh - h) / 2
  }
  ctx.drawImage(img, dx, dy, dw, dh)
}

function garmentBox(W, H, aspect, frac = 0.86) {
  let bw = W * frac
  let bh = bw / aspect
  const maxH = H * 0.94
  if (bh > maxH) {
    bh = maxH
    bw = bh * aspect
  }
  return { x: (W - bw) / 2, y: (H - bh) / 2, w: bw, h: bh }
}

async function ensureFonts(layers) {
  const families = new Set(layers.map((l) => l.font).filter(Boolean))
  await Promise.all([...families].map((f) => document.fonts.load(`700 40px "${f}"`).catch(() => {})))
  await document.fonts.ready
}

// ---- render a single layer to its own offscreen canvas ----
async function layerToCanvas(layer, unitW) {
  const px = (v) => (v / 100) * unitW

  if (layer.kind === 'text') {
    const fontSize = px(layer.size)
    const family = layer.font || 'Space Grotesk'
    const font = `700 ${fontSize}px "${family}"`
    const meas = document.createElement('canvas').getContext('2d')
    meas.font = font
    const tw = Math.max(1, meas.measureText(layer.text).width)
    const w = Math.ceil(tw + fontSize * 0.7)
    const h = Math.ceil(fontSize * 1.5)
    const cv = document.createElement('canvas')
    cv.width = w
    cv.height = h
    const g = cv.getContext('2d')
    g.font = font
    g.textBaseline = 'middle'
    const cx = w / 2
    const cy = h / 2
    if (layer.effect === 'puff') {
      g.fillStyle = 'rgba(255,255,255,0.4)'
      g.fillText(layer.text, cx, cy + fontSize * 0.05)
    }
    if (layer.effect === 'embroidery') {
      g.shadowColor = 'rgba(0,0,0,0.65)'
      g.shadowBlur = fontSize * 0.07
      g.shadowOffsetY = fontSize * 0.02
    }
    if (layer.outline) {
      g.strokeStyle = layer.outlineColor || '#0A0A0A'
      g.lineWidth = Math.max(1.5, fontSize * 0.16)
      g.lineJoin = 'round'
      g.strokeText(layer.text, cx, cy)
    }
    g.fillStyle = layer.color || '#FFFFFF'
    g.fillText(layer.text, cx, cy)
    return cv
  }

  // image / sticker / AI emblem
  const img = await loadImage(layer.src)
  const aspect = img.width / img.height
  const w = px(layer.w)
  const h = w / aspect
  const pad = Math.ceil(w * 0.12) + 6
  const cv = document.createElement('canvas')
  cv.width = Math.ceil(w + pad * 2)
  cv.height = Math.ceil(h + pad * 2)
  cv.getContext('2d').drawImage(img, pad, pad, w, h)
  return cv
}

function applyDistress(cv, grunge) {
  const tmp = document.createElement('canvas')
  tmp.width = cv.width
  tmp.height = cv.height
  const g = tmp.getContext('2d')
  g.drawImage(cv, 0, 0)
  g.globalCompositeOperation = 'destination-out'
  g.globalAlpha = 0.85
  g.drawImage(grunge, 0, 0, cv.width, cv.height)
  return tmp
}

function drawLayerOnMain(ctx, cv, layer, box, blend, grunge) {
  const cx = box.x + (layer.x / 100) * box.w
  const cy = box.y + (layer.y / 100) * box.h
  const rot = ((layer.rot || 0) * Math.PI) / 180
  let final = cv
  if (layer.effect === 'distressed' && grunge) final = applyDistress(cv, grunge)
  ctx.save()
  ctx.translate(cx, cy)
  ctx.rotate(rot)
  ctx.globalCompositeOperation = layer.effect === 'washed' ? 'source-over' : blend
  ctx.globalAlpha = layer.effect === 'washed' ? Math.min(1, (layer.opacity ?? 0.95) * 0.75) : layer.opacity ?? 0.95
  if (layer.effect === 'embroidery') ctx.filter = 'saturate(1.35) contrast(1.05)'
  ctx.drawImage(final, -final.width / 2, -final.height / 2)
  ctx.restore()
}

async function drawGarmentScene(ctx, design, side, box) {
  const garment = GARMENTS[design.garment]
  const color = COLORS.find((c) => c.id === design.color) || COLORS[0]
  const img = await loadImage(garment.img[side])
  const layers = (design.layers?.[side] || []).slice().reverse()
  const grunge = await loadImage('/assets/grunge.png').catch(() => null)

  // dye: flat color clipped to the garment silhouette
  const comp = document.createElement('canvas')
  comp.width = Math.max(2, Math.ceil(box.w))
  comp.height = Math.max(2, Math.ceil(box.h))
  const cg = comp.getContext('2d')
  cg.fillStyle = color.hex
  cg.fillRect(0, 0, comp.width, comp.height)
  cg.globalCompositeOperation = 'destination-in'
  cg.drawImage(img, 0, 0, comp.width, comp.height)
  ctx.drawImage(comp, box.x, box.y)

  ctx.save()
  ctx.beginPath()
  ctx.rect(box.x, box.y, box.w, box.h)
  ctx.clip()
  await ensureFonts(layers)
  const blend = color.dark ? 'source-over' : 'multiply'
  for (const layer of layers) {
    const cv = await layerToCanvas(layer, box.w)
    drawLayerOnMain(ctx, cv, layer, box, blend, grunge)
  }
  ctx.restore()

  // fabric shading + grain over the print so the design sits "in" the fabric
  ctx.save()
  ctx.beginPath()
  ctx.rect(box.x, box.y, box.w, box.h)
  ctx.clip()
  ctx.globalCompositeOperation = 'multiply'
  ctx.globalAlpha = 0.55
  ctx.filter = 'grayscale(1) contrast(1.05)'
  ctx.drawImage(img, box.x, box.y, box.w, box.h)
  ctx.filter = 'none'
  ctx.globalAlpha = 0.06
  ctx.globalCompositeOperation = 'overlay'
  const noise = await loadImage('/assets/fabric-noise.png').catch(() => null)
  if (noise) {
    ctx.fillStyle = ctx.createPattern(noise, 'repeat')
    ctx.fillRect(box.x, box.y, box.w, box.h)
  }
  ctx.restore()
}

async function paintBackground(ctx, design, W, H) {
  const bg = design.background || 'studio'
  if (bg === 'studio') {
    const grad = ctx.createLinearGradient(0, 0, 0, H)
    grad.addColorStop(0, '#1B1B1F')
    grad.addColorStop(1, '#0B0B0D')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, W, H)
  } else if (bg === 'color') {
    ctx.fillStyle = design.bgColor || '#141416'
    ctx.fillRect(0, 0, W, H)
  } else {
    const conf = { window: '/assets/bg-window.jpg', palm: '/assets/bg-palm.jpg', street: '/assets/bg-street.jpg' }[bg]
    if (conf) {
      try {
        const img = await loadImage(conf)
        coverDraw(ctx, img, 0, 0, W, H)
      } catch {
        ctx.fillStyle = '#141416'
        ctx.fillRect(0, 0, W, H)
      }
    } else {
      ctx.fillStyle = '#141416'
      ctx.fillRect(0, 0, W, H)
    }
  }
}

function watermark(ctx, W, H) {
  const s = Math.max(13, W * 0.02)
  ctx.save()
  ctx.font = `600 ${s}px "Space Grotesk", sans-serif`
  ctx.fillStyle = 'rgba(255,255,255,0.55)'
  ctx.textAlign = 'right'
  ctx.textBaseline = 'bottom'
  ctx.fillText('Made with ThreadLab', W - s * 0.8, H - s * 0.6)
  ctx.restore()
}

export async function renderMockup({ design, side = 'front', width = 1200, height = 1500, background, watermark: wm = false }) {
  const cv = document.createElement('canvas')
  cv.width = width
  cv.height = height
  const ctx = cv.getContext('2d')
  const d = { ...design, background: background || design.background }
  await paintBackground(ctx, d, width, height)
  const aspect = GARMENTS[d.garment].aspect[side]
  const box = garmentBox(width, height, aspect, 0.86)
  await drawGarmentScene(ctx, d, side, box)
  if (wm) watermark(ctx, width, height)
  return cv
}

export async function renderPrintFile({ design, side = 'front', dpi = 300, inches = 12 }) {
  const size = dpi * inches
  const cv = document.createElement('canvas')
  cv.width = size
  cv.height = size
  const ctx = cv.getContext('2d')
  const area = PRINT_AREAS[design.garment][side].full
  const scale = size / area.w
  ctx.scale(scale, scale)
  ctx.translate(-area.x, -area.y)
  const layers = (design.layers?.[side] || []).slice().reverse()
  await ensureFonts(layers)
  const grunge = await loadImage('/assets/grunge.png').catch(() => null)
  for (const layer of layers) {
    const lcv = await layerToCanvas(layer, 100)
    drawLayerOnMain(ctx, lcv, layer, { x: 0, y: 0, w: 100, h: 100 }, 'source-over', grunge)
  }
  return cv
}

export function downloadCanvas(cv, filename) {
  cv.toBlob((blob) => {
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 4000)
  }, 'image/png')
}
