// Sticker SVG artwork as data URIs. Each sticker is a single-color glyph on a 48x48 viewBox.

const paths = {
  star: 'M24 3l5.7 12.3 13.4 1.7-9.9 9.3 2.5 13.3L24 33.2l-11.7 6.4 2.5-13.3-9.9-9.3 13.4-1.7z',
  flame:
    'M24 3c3 4.5 9 8 9 14a9 9 0 11-18 0c0-3.4 1.8-5.8 3.5-7.7C18.7 11.5 20 8.4 24 3zm0 23.5a5.5 5.5 0 005.5-5.5c0-2.2-1.2-3.9-2.6-5.5-.4 1.6-1.3 2.6-2.6 3.1.6-2.5-.3-5.9-1.8-7.9-1.9 2.9-4.5 6-4.5 10.3a5.5 5.5 0 006 5.5z',
  lightning: 'M27 2L8 27h11l-3 19 19-25H24l3-19z',
  smiley: null, // composed
  car: null,
  mascot: null,
  sunburst: null,
  skull: null,
}

export function stickerSVG(shape, color = '#D4FF3F', opts = {}) {
  const c = encodeURIComponent(color)
  let body = ''
  switch (shape) {
    case 'star':
      body = `<path d="${paths.star}" fill="${c}"/>`
      break
    case 'flame':
      body = `<path d="${paths.flame}" fill="${c}"/>`
      break
    case 'lightning':
      body = `<path d="${paths.lightning}" fill="${c}"/>`
      break
    case 'smiley':
      body = `<circle cx="24" cy="24" r="20" fill="${c}"/>
        <circle cx="17" cy="20" r="2.6" fill="#0A0A0A"/>
        <circle cx="31" cy="20" r="2.6" fill="#0A0A0A"/>
        <path d="M14 29c2.5 4 6 6 10 6s7.5-2 10-6" stroke="#0A0A0A" stroke-width="3" fill="none" stroke-linecap="round"/>`
      break
    case 'car':
      body = `<path d="M6 30l3-9c.5-1.4 1.8-2.3 3.4-2.3h9.2l4.4-4.6c.8-.8 1.9-1.3 3-1.2l4.9.6c1.5.2 2.7 1.3 3 2.8l1.2 4.9c.3 1.2-.6 2.4-1.9 2.4H8.9c-1.2 0-2.3-.4-2.9-1.1z" fill="${c}"/>
        <circle cx="15" cy="32.5" r="4" fill="#0A0A0A"/><circle cx="15" cy="32.5" r="1.7" fill="${c}"/>
        <circle cx="33" cy="32.5" r="4" fill="#0A0A0A"/><circle cx="33" cy="32.5" r="1.7" fill="${c}"/>`
      break
    case 'mascot':
      body = `<path d="M14 6l3 6h14l3-6 2.5 6.5V38a6 6 0 01-6 6H17.5a6 6 0 01-6-6V12.5z" fill="${c}"/>
        <circle cx="18.5" cy="25" r="3" fill="#0A0A0A"/><circle cx="29.5" cy="25" r="3" fill="#0A0A0A"/>
        <path d="M18 33c1.8 2.2 3.8 3.2 6 3.2s4.2-1 6-3.2" stroke="#0A0A0A" stroke-width="2.6" fill="none" stroke-linecap="round"/>`
      break
    case 'sunburst':
      body = `<path d="M8 40a16 16 0 0132 0z" fill="${c}"/>
        ${[0, 30, 60, 90, 120, 150]
          .map(
            (a) => `<rect x="22.5" y="2" width="3" height="11" rx="1.5" fill="${c}" transform="rotate(${a} 24 18)"/>`
          )
          .join('')}
        <circle cx="24" cy="18" r="5" fill="${c}"/>`
      break
    case 'skull':
      body = `<path fill-rule="evenodd" fill="${c}" d="M24 4c-8.3 0-14 5.7-14 13.5 0 4.4 2 7.7 4.7 9.8.6.4.8 1.1.8 1.8v3.4c0 1.1.9 2 2 2h1.5v-4h2.5v4h3v-4h2v4h3v-4h2.5v4H31c1.1 0 2-.9 2-2v-3.4c0-.7.2-1.4.8-1.8C36.5 25.2 38.5 21.9 38.5 17.5 38.5 9.7 32.3 4 24 4zM15.5 18.5a3.5 3.5 0 117 0 3.5 3.5 0 01-7 0zm10 0a3.5 3.5 0 117 0 3.5 3.5 0 01-7 0zm-6.5 9h9l-4.5 5.5z"/>`
      break
    default:
      body = `<circle cx="24" cy="24" r="20" fill="${c}"/>`
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">${body}</svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

// AI-generated emblem artwork (multi-color, no text — text is added as real text layers)
export function emblemSVG(style, seed = 0) {
  const palettes = {
    anime: ['#D4FF3F', '#8B5CF6', '#0A0A0A'],
    vintage: ['#E8B04B', '#B4452F', '#F2E3C6'],
    y2k: ['#C9C9FF', '#8B5CF6', '#D4FF3F'],
    minimal: ['#FFFFFF', '#9C9C9C'],
    bangla: ['#D4FF3F', '#8B5CF6', '#F2E3C6'],
    streetwear: ['#D4FF3F', '#FF4D6D', '#0A0A0A'],
  }
  const p = palettes[style] || palettes.streetwear
  let art = ''
  if (style === 'anime') {
    art = `<path d="M50 8L14 50h14l-8 22 40-50H46l6-14z" fill="${p[0]}"/>`
      + `<circle cx="72" cy="26" r="10" fill="${p[1]}"/>`
      + `<path d="M6 70c10-6 20-6 30 0" stroke="${p[1]}" stroke-width="5" fill="none" stroke-linecap="round"/>`
  } else if (style === 'vintage') {
    art = `<circle cx="50" cy="50" r="26" fill="none" stroke="${p[0]}" stroke-width="5"/>`
      + `<circle cx="50" cy="50" r="18" fill="${p[1]}"/>`
      + `<path d="M50 32v-14M50 68v14M32 50H18M68 50h14M37 37L27 27M63 63l10 10M63 37l10-10M37 63l-10 10" stroke="${p[0]}" stroke-width="5" stroke-linecap="round"/>`
  } else if (style === 'y2k') {
    art = `<path d="M50 6l9 26 27 1-21 17 7 27-22-16-22 16 7-27-21-17 27-1z" fill="${p[0]}" stroke="${p[1]}" stroke-width="4" stroke-linejoin="round"/>`
      + `<circle cx="82" cy="78" r="9" fill="${p[2]}"/><circle cx="14" cy="20" r="6" fill="${p[1]}"/>`
  } else if (style === 'minimal') {
    art = `<circle cx="50" cy="50" r="24" fill="none" stroke="${p[0]}" stroke-width="4"/>`
      + `<path d="M50 34v32M34 50h32" stroke="${p[0]}" stroke-width="4"/>`
  } else if (style === 'bangla') {
    art = `<path d="M20 80V36c0-12 9-20 20-20s20 8 20 20v44" fill="none" stroke="${p[0]}" stroke-width="7"/>`
      + `<path d="M32 80V44c0-8 5-13 11-13" fill="none" stroke="${p[1]}" stroke-width="6" stroke-linecap="round"/>`
      + `<circle cx="50" cy="86" r="6" fill="${p[2]}"/>`
  } else {
    art = `<path d="M10 84L42 20h16L26 84z" fill="${p[0]}"/>`
      + `<path d="M56 84l10-20h12l-10 20z" fill="${p[1]}"/>`
      + `<path d="M14 12h20l-4 10H10z" fill="${p[2]}"/>`
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${art}</svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}
