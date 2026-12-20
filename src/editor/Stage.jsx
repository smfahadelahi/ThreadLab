import React, { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useStore } from '../store'
import { GARMENTS, COLORS, PRINT_AREAS } from '../data/garments'
import { useMeasure } from '../utils/useMeasure'
import { effectStyle } from '../components/GarmentVisual'

const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

function layerBBox(layer) {
  if (layer.kind === 'text') {
    const wEst = layer.size * 0.52 * Math.max(1, layer.text.length)
    return { w: wEst, h: layer.size * 1.6 }
  }
  return { w: layer.w, h: layer.w * 0.75 }
}

function outsideGuide(layer, guide) {
  const { w, h } = layerBBox(layer)
  const x1 = layer.x - w / 2
  const x2 = layer.x + w / 2
  const y1 = layer.y - h / 2
  const y2 = layer.y + h / 2
  const gx1 = guide.x - guide.w / 2
  const gx2 = guide.x + guide.w / 2
  const gy1 = guide.y - guide.h / 2
  const gy2 = guide.y + guide.h / 2
  return x1 < gx1 - 1 || x2 > gx2 + 1 || y1 < gy1 - 1 || y2 > gy2 + 1
}

function Face({ design, side, boxW, interactive }) {
  const garment = GARMENTS[design.garment]
  const color = COLORS.find((c) => c.id === design.color) || COLORS[0]
  const layers = design.layers?.[side] || []
  const blend = color.dark ? 'normal' : 'multiply'
  const selectedId = useStore((s) => s.selectedLayerId)
  const selectLayer = useStore((s) => s.selectLayer)
  const mutate = useStore((s) => s.mutate)
  const setActiveTool = useStore((s) => s.setActiveTool)
  const dragRef = useRef(null)
  const boxRef = useRef(null)
  const pointersRef = useRef(new Map())
  const pinchRef = useRef(null)

  const guide = PRINT_AREAS[design.garment][side].full
  const anyOutside = layers.some((l) => outsideGuide(l, guide))

  useEffect(() => () => {
    window.removeEventListener('pointermove', onMove)
  }, [])

  // native wheel listener (needs passive:false to preventDefault)
  useEffect(() => {
    const el = boxRef.current
    if (!el) return
    const handler = (e) => {
      if (!selectedId) return
      e.preventDefault()
      const factor = e.deltaY < 0 ? 1.06 : 0.94
      mutate(
        (dr) => {
          const l = dr.layers[side].find((x) => x.id === selectedId)
          if (l) {
            if (l.kind === 'text') l.size = clamp(l.size * factor, 1.5, 40)
            else l.w = clamp(l.w * factor, 2, 160)
          }
          return dr
        },
        `wheel-${selectedId}`
      )
    }
    el.addEventListener('wheel', handler, { passive: false })
    return () => el.removeEventListener('wheel', handler)
  }, [selectedId, side, boxW])

  function onMove(e) {
    const d = dragRef.current
    if (!d || !boxRef.current) return
    const rect = boxRef.current.getBoundingClientRect()
    if (d.mode === 'move') {
      const mirror = side === 'back' ? -1 : 1
      const dx = ((e.clientX - d.startX) / rect.width) * 100 * mirror
      const dy = ((e.clientY - d.startY) / rect.height) * 100
      mutate(
        (dr) => {
          const l = dr.layers[side].find((x) => x.id === d.id)
          if (l) {
            l.x = clamp(d.origX + dx, -10, 110)
            l.y = clamp(d.origY + dy, -10, 110)
          }
          return dr
        },
        `drag-${d.id}`
      )
    } else if (d.mode === 'resize') {
      const cx = rect.left + (d.cx / 100) * rect.width
      const cy = rect.top + (d.cy / 100) * rect.height
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy)
      const factor = dist / Math.max(20, d.startDist)
      mutate(
        (dr) => {
          const l = dr.layers[side].find((x) => x.id === d.id)
          if (l) {
            if (l.kind === 'text') l.size = clamp(d.origSize * factor, 1.5, 40)
            else l.w = clamp(d.origSize * factor, 2, 160)
          }
          return dr
        },
        `resize-${d.id}`
      )
    } else if (d.mode === 'rotate') {
      const cx = rect.left + (d.cx / 100) * rect.width
      const cy = rect.top + (d.cy / 100) * rect.height
      const ang = (Math.atan2(e.clientY - cy, e.clientX - cx) * 180) / Math.PI
      const mirror = side === 'back' ? -1 : 1
      mutate(
        (dr) => {
          const l = dr.layers[side].find((x) => x.id === d.id)
          if (l) l.rot = Math.round(d.origRot + (ang - d.startAng) * mirror)
          return dr
        },
        `rotate-${d.id}`
      )
    }
  }

  function onUp() {
    dragRef.current = null
    window.removeEventListener('pointermove', onMove)
  }

  function startDrag(e, layer, mode) {
    if (!interactive) return
    e.preventDefault()
    selectLayer(layer.id)
    const rect = boxRef.current.getBoundingClientRect()
    const cx = rect.left + (layer.x / 100) * rect.width
    const cy = rect.top + (layer.y / 100) * rect.height
    dragRef.current = {
      id: layer.id,
      mode,
      startX: e.clientX,
      startY: e.clientY,
      origX: layer.x,
      origY: layer.y,
      origSize: layer.kind === 'text' ? layer.size : layer.w,
      startDist: mode === 'resize' ? Math.hypot(e.clientX - cx, e.clientY - cy) : 0,
      startAng: (Math.atan2(e.clientY - cy, e.clientX - cx) * 180) / Math.PI,
      origRot: layer.rot || 0,
      cx: layer.x,
      cy: layer.y,
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp, { once: true })
  }

  // pinch tracking at face level
  function onPointerDown(e) {
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (pointersRef.current.size === 2 && selectedId) {
      const [a, b] = [...pointersRef.current.values()]
      pinchRef.current = {
        dist: Math.hypot(a.x - b.x, a.y - b.y),
        ang: (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI,
      }
      dragRef.current = null
    } else if (e.target === boxRef.current || e.target.tagName === 'IMG') {
      // tapped empty garment area → deselect
      selectLayer(null)
    }
  }
  function onPointerMove(e) {
    if (!pointersRef.current.has(e.pointerId)) return
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    const p = pinchRef.current
    if (p && pointersRef.current.size === 2 && selectedId) {
      const [a, b] = [...pointersRef.current.values()]
      const dist = Math.hypot(a.x - b.x, a.y - b.y)
      const ang = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI
      const layer = design.layers[side].find((l) => l.id === selectedId)
      if (layer) {
        const factor = dist / Math.max(30, p.dist)
        const rotDelta = ang - p.ang
        mutate(
          (dr) => {
            const l = dr.layers[side].find((x) => x.id === selectedId)
            if (l) {
              if (l.kind === 'text') l.size = clamp(l.size * factor, 1.5, 40)
              else l.w = clamp(l.w * factor, 2, 160)
              l.rot = (l.rot || 0) + rotDelta
            }
            return dr
          },
          `pinch-${selectedId}`
        )
      }
      pinchRef.current = { dist, ang }
    }
  }
  function onPointerUp(e) {
    pointersRef.current.delete(e.pointerId)
    if (pointersRef.current.size < 2) pinchRef.current = null
  }

  return (
    <div
      ref={boxRef}
      className="relative w-full h-full select-none"
      style={{ touchAction: interactive ? 'none' : 'auto' }}
      onPointerDown={interactive ? onPointerDown : undefined}
      onPointerMove={interactive ? onPointerMove : undefined}
      onPointerUp={interactive ? onPointerUp : undefined}
      onPointerCancel={interactive ? onPointerUp : undefined}
    >
      {/* garment: white base + silhouette-masked dye + fold shading */}
      <img src={garment.img[side]} alt={garment.name} draggable={false} className="absolute inset-0 w-full h-full" />
      <div
        className="absolute inset-0 transition-colors duration-500 pointer-events-none"
        style={{
          background: color.hex,
          WebkitMaskImage: `url(${garment.img[side]})`,
          maskImage: `url(${garment.img[side]})`,
          WebkitMaskSize: '100% 100%',
          maskSize: '100% 100%',
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
        }}
      />
      {/* layers */}
      {layers.map((layer) => {
        const selected = interactive && layer.id === selectedId
        const bad = outsideGuide(layer, guide)
        return (
          <div
            key={layer.id}
            onPointerDown={interactive ? (e) => startDrag(e, layer, 'move') : undefined}
            onDoubleClick={interactive ? () => layer.kind === 'text' && setActiveTool('text') : undefined}
            className="absolute cursor-grab active:cursor-grabbing"
            style={{
              left: `${layer.x}%`,
              top: `${layer.y}%`,
              transform: `translate(-50%,-50%) rotate(${layer.rot || 0}deg)`,
              width: layer.kind === 'text' ? 'auto' : `${layer.w}%`,
              mixBlendMode: layer.effect === 'washed' ? 'normal' : blend,
              ...effectStyle(layer),
            }}
          >
            {layer.kind === 'text' ? (
              <CurvedOrPlainText layer={layer} boxW={boxW} />
            ) : (
              <img src={layer.src} alt="" draggable={false} className="w-full pointer-events-none" />
            )}
            {selected && (
              <>
                <div className="absolute -inset-2 border border-dashed rounded-md pointer-events-none" style={{ borderColor: bad ? '#FF4D6D' : '#D4FF3F' }} />
                {/* rotate handle */}
                <div
                  onPointerDown={(e) => {
                    e.stopPropagation()
                    startDrag(e, layer, 'rotate')
                  }}
                  className="absolute left-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-lime text-ink flex items-center justify-center cursor-grab active:cursor-grabbing shadow-lime"
                  style={{ top: -34, touchAction: 'none' }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                    <path d="M21 12a9 9 0 11-3-6.7" />
                    <path d="M21 3v5h-5" />
                  </svg>
                </div>
                {/* resize handle */}
                <div
                  onPointerDown={(e) => {
                    e.stopPropagation()
                    startDrag(e, layer, 'resize')
                  }}
                  className="absolute w-7 h-7 rounded-full bg-lime text-ink flex items-center justify-center cursor-nwse-resize shadow-lime"
                  style={{ bottom: -14, right: -14, touchAction: 'none' }}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                    <path d="M15 3v18M3 15l18-12M9 21l12-12" />
                  </svg>
                </div>
              </>
            )}
          </div>
        )
      })}
      {/* fabric shading over print */}
      <img
        src={garment.img[side]}
        alt=""
        draggable={false}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ mixBlendMode: 'multiply', opacity: color.dark ? 0.22 : 0.5, filter: 'grayscale(1) contrast(1.05)' }}
      />
      {/* fabric grain */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: 'url(/assets/fabric-noise.png)', mixBlendMode: 'overlay', opacity: 0.07 }}
      />
      {/* neck label */}
      {design.brand?.show && side === 'front' && (
        <div className="absolute left-1/2 -translate-x-1/2 pointer-events-none" style={{ top: '4.5%', background: '#F3EEE2', borderRadius: 2, padding: '1.2% 2.2%' }}>
          <span style={{ fontFamily: '"Space Grotesk"', fontWeight: 700, fontSize: `${Math.max(6, boxW * 0.016)}px`, color: '#222', letterSpacing: '0.08em' }}>
            {design.brand.text || 'THREADLAB'}
          </span>
        </div>
      )}
      {/* print guide */}
      {interactive && (
        <div
          className="absolute pointer-events-none border-[1.5px] border-dashed rounded-sm transition-colors duration-300"
          style={{
            left: `${guide.x - guide.w / 2}%`,
            top: `${guide.y - guide.h / 2}%`,
            width: `${guide.w}%`,
            height: `${guide.h}%`,
            borderColor: anyOutside ? 'rgba(255,77,109,0.85)' : 'rgba(212,255,63,0.4)',
          }}
        >
          <span
            className="absolute -top-5 left-0 text-[10px] font-semibold tracking-wide"
            style={{ color: anyOutside ? '#FF4D6D' : 'rgba(212,255,63,0.75)' }}
          >
            {anyOutside ? 'Outside print area' : 'Print area'}
          </span>
        </div>
      )}
    </div>
  )
}

function CurvedOrPlainText({ layer, boxW }) {
  const fontSize = (layer.size / 100) * boxW
  const style = {
    fontFamily: `"${layer.font}", sans-serif`,
    fontWeight: 700,
    fontSize: `${fontSize}px`,
    color: layer.color || '#fff',
    whiteSpace: 'nowrap',
    lineHeight: 1.1,
  }
  if (layer.outline) {
    style.WebkitTextStroke = `${Math.max(1, fontSize * 0.09)}px ${layer.outlineColor || '#0A0A0A'}`
    style.paintOrder = 'stroke fill'
  }
  if (layer.curve) {
    const id = `arc-${layer.id}`
    return (
      <div style={{ height: fontSize * 1.7 }}>
        <svg viewBox="0 0 100 60" preserveAspectRatio="none" className="w-full h-full overflow-visible">
          <defs>
            <path id={id} d="M 6 54 Q 50 -14 94 54" fill="none" />
          </defs>
          <text style={{ fontFamily: `"${layer.font}", sans-serif`, fontWeight: 700, fontSize: 22 }}>
            <textPath href={`#${id}`} startOffset="50%" textAnchor="middle" fill={layer.color || '#fff'}>
              {layer.text}
            </textPath>
          </text>
        </svg>
      </div>
    )
  }
  return <div style={style}>{layer.text}</div>
}

export default function Stage() {
  const draft = useStore((s) => s.draft)
  const mutate = useStore((s) => s.mutate)
  const garment = GARMENTS[draft.garment]
  const aspect = garment.aspect[draft.side]
  const [bind, { w: stageW, h: stageH }] = useMeasure()

  // size the garment box: width 92% of stage, but never taller than 92% of stage height
  let boxW = stageW * 0.92
  let boxH = boxW / aspect
  const maxH = stageH * 0.94
  if (boxH > maxH) {
    boxH = maxH
    boxW = boxH * aspect
  }

  return (
    <div ref={bind} className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(120% 90% at 50% 0%, #232327 0%, #141416 55%, #0C0C0E 100%)' }} />
      <div className="absolute inset-0 stage-grid" />
      <div className="absolute inset-0 flex items-center justify-center" style={{ perspective: 1400 }}>
        <motion.div
          className="relative"
          style={{ width: boxW, height: boxH, transformStyle: 'preserve-3d' }}
          animate={{ rotateY: draft.side === 'front' ? 0 : 180 }}
          transition={{ type: 'spring', stiffness: 90, damping: 16 }}
        >
          <div style={{ backfaceVisibility: 'hidden' }} className="absolute inset-0">
            <Face design={draft} side="front" boxW={boxW} interactive={draft.side === 'front'} />
          </div>
          <div style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }} className="absolute inset-0">
            <Face design={draft} side="back" boxW={boxW} interactive={draft.side === 'back'} />
          </div>
        </motion.div>
      </div>
      {/* soft floor shadow */}
      <div
        className="absolute left-1/2 -translate-x-1/2 bottom-[4%] rounded-full pointer-events-none"
        style={{ width: boxW * 0.7, height: 26, background: 'radial-gradient(50% 50% at 50% 50%, rgba(0,0,0,0.55), transparent 70%)' }}
      />
    </div>
  )
}
