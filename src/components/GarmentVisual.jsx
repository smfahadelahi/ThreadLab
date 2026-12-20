import React from 'react'
import { GARMENTS, COLORS } from '../data/garments'
import { useMeasure } from '../utils/useMeasure'

export function stageBgStyle(design) {
  const bg = design.background || 'studio'
  if (bg === 'studio') {
    return {
      background: 'radial-gradient(120% 90% at 50% 0%, #232327 0%, #141416 55%, #0C0C0E 100%)',
    }
  }
  if (bg === 'color') return { background: design.bgColor || '#141416' }
  const map = { window: '/assets/bg-window.jpg', palm: '/assets/bg-palm.jpg', street: '/assets/bg-street.jpg' }
  if (map[bg]) {
    return {
      backgroundImage: `url(${map[bg]})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    }
  }
  return { background: '#141416' }
}

export function effectStyle(layer) {
  switch (layer.effect) {
    case 'puff':
      return {
        filter: 'drop-shadow(0 1px 0 rgba(255,255,255,0.28)) drop-shadow(0 3px 5px rgba(0,0,0,0.45))',
      }
    case 'embroidery':
      return {
        filter:
          'saturate(1.35) contrast(1.06) drop-shadow(1px 1px 0 rgba(255,255,255,0.22)) drop-shadow(-0.5px -0.5px 0 rgba(0,0,0,0.4))',
      }
    case 'distressed':
      return {
        WebkitMaskImage: 'url(/assets/grunge.png)',
        maskImage: 'url(/assets/grunge.png)',
        WebkitMaskMode: 'luminance',
        maskMode: 'luminance',
        opacity: Math.min(1, (layer.opacity ?? 0.95) * 0.92),
      }
    case 'washed':
      return { opacity: Math.min(1, (layer.opacity ?? 0.95) * 0.72), filter: 'saturate(0.75) contrast(0.96)' }
    default:
      return {}
  }
}

function TextLayer({ layer, boxW }) {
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
    const h = fontSize * 1.6
    return (
      <div className="w-full" style={{ height: h }}>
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

// Pure visual garment + design renderer. Scales to any container width.
export default function GarmentVisual({ design, side = 'front', showBrand = true }) {
  const garment = GARMENTS[design.garment]
  const color = COLORS.find((c) => c.id === design.color) || COLORS[0]
  const aspect = garment.aspect[side]
  const [bind, { w: boxW }] = useMeasure()
  const layers = design.layers?.[side] || []
  const blend = color.dark ? 'normal' : 'multiply'

  return (
    <div ref={bind} className="relative w-full" style={{ aspectRatio: `${aspect}` }}>
      {boxW > 0 && (
        <>
          {/* white fabric base */}
          <img
            src={garment.img[side]}
            alt={garment.name}
            draggable={false}
            className="absolute inset-0 w-full h-full select-none"
          />
          {/* dye layer masked to the garment silhouette (smooth color transition) */}
          <div
            className="absolute inset-0 transition-colors duration-500"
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
          {/* design layers */}
          {layers.map((layer) => (
            <div
              key={layer.id}
              className="absolute"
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
                <TextLayer layer={layer} boxW={boxW} />
              ) : (
                <img src={layer.src} alt="" draggable={false} className="w-full select-none" />
              )}
            </div>
          ))}
          {/* fabric shading so the print sits in the folds */}
          <img
            src={garment.img[side]}
            alt=""
            draggable={false}
            className="absolute inset-0 w-full h-full select-none pointer-events-none"
            style={{ mixBlendMode: 'multiply', opacity: 0.55, filter: 'grayscale(1) contrast(1.05)' }}
          />
          {/* fabric grain */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: 'url(/assets/fabric-noise.png)',
              mixBlendMode: 'overlay',
              opacity: 0.07,
            }}
          />
          {/* neck label */}
          {showBrand && design.brand?.show && side === 'front' && (
            <div
              className="absolute left-1/2 -translate-x-1/2 pointer-events-none"
              style={{ top: '4.5%', background: '#F3EEE2', borderRadius: 2, padding: '1.5% 2.5%' }}
            >
              <span style={{ fontFamily: '"Space Grotesk"', fontWeight: 700, fontSize: `${Math.max(6, boxW * 0.016)}px`, color: '#222', letterSpacing: '0.08em' }}>
                {design.brand.text || 'THREADLAB'}
              </span>
            </div>
          )}
        </>
      )}
    </div>
  )
}
