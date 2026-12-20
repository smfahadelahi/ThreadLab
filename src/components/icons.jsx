import React from 'react'

const I = ({ children, size = 20, className = '', strokeWidth = 1.9 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {children}
  </svg>
)

export const IconHome = (p) => <I {...p}><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V21h14V9.5" /><path d="M9 21v-6h6v6" /></I>
export const IconPlus = (p) => <I {...p}><path d="M12 5v14M5 12h14" /></I>
export const IconGrid = (p) => <I {...p}><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></I>
export const IconBag = (p) => <I {...p}><path d="M6 7h12l1 14H5L6 7z" /><path d="M9 10V6a3 3 0 016 0v4" /></I>
export const IconUser = (p) => <I {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 5-5.5 8-5.5s6.5 1.5 8 5.5" /></I>
export const IconSearch = (p) => <I {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.8-3.8" /></I>
export const IconUndo = (p) => <I {...p}><path d="M9 14 4 9l5-5" /><path d="M4 9h10a6 6 0 016 6v1" /></I>
export const IconRedo = (p) => <I {...p}><path d="m15 14 5-5-5-5" /><path d="M20 9H10a6 6 0 00-6 6v1" /></I>
export const IconExport = (p) => <I {...p}><path d="M12 15V3" /><path d="m7 8 5-5 5 5" /><path d="M4 15v4a2 2 0 002 2h12a2 2 0 002-2v-4" /></I>
export const IconX = (p) => <I {...p}><path d="M18 6 6 18M6 6l12 12" /></I>
export const IconBack = (p) => <I {...p}><path d="m15 18-6-6 6-6" /></I>
export const IconTrash = (p) => <I {...p}><path d="M3 6h18" /><path d="M8 6V4h8v2" /><path d="M6 6l1 15h10l1-15" /><path d="M10 11v6M14 11v6" /></I>
export const IconCopy = (p) => <I {...p}><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15H4a1 1 0 01-1-1V4a1 1 0 011-1h10a1 1 0 011 1v1" /></I>
export const IconCheck = (p) => <I {...p}><path d="m4 12.5 5 5L20 6.5" /></I>
export const IconUpload = (p) => <I {...p}><path d="M12 16V4" /><path d="m7 9 5-5 5 5" /><path d="M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2" /></I>
export const IconSpark = (p) => <I {...p}><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" /><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z" /></I>
export const IconType = (p) => <I {...p}><path d="M4 7V5h16v2" /><path d="M12 5v14" /><path d="M9 19h6" /></I>
export const IconSticker = (p) => <I {...p}><path d="M21 12a9 9 0 11-9-9" /><path d="M21 3v6h-6" /><circle cx="9" cy="10" r="0.5" fill="currentColor" /><circle cx="15" cy="10" r="0.5" fill="currentColor" /></I>
export const IconTarget = (p) => <I {...p}><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="2.5" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3" /></I>
export const IconWand = (p) => <I {...p}><path d="m6 21 12-12" /><path d="M17 3l.8 2.2L20 6l-2.2.8L17 9l-.8-2.2L14 6l2.2-.8z" /><path d="M6 3l.7 1.8L8.5 5.5l-1.8.7L6 8l-.7-1.8L3.5 5.5l1.8-.7z" /></I>
export const IconImage = (p) => <I {...p}><rect x="3" y="4" width="18" height="16" rx="2.5" /><circle cx="9" cy="10" r="1.8" /><path d="m4 18 5-5 3 3 4-4 4 4" /></I>
export const IconTag = (p) => <I {...p}><path d="M3 12V4h8l9 9-8 8-9-9z" /><circle cx="8" cy="9" r="1.5" /></I>
export const IconLayers = (p) => <I {...p}><path d="m12 3 9 5-9 5-9-5 9-5z" /><path d="m3 13 9 5 9-5" /></I>
export const IconShirt = (p) => <I {...p}><path d="M20.4 5.6 16 3h-3l-1 2h-0l-1-2H8L3.6 5.6 2 9l3 1.5V20a1 1 0 001 1h14a1 1 0 001-1v-9.5L22 9z" transform="translate(0,0)" /></I>
export const IconPalette = (p) => <I {...p}><path d="M12 3a9 9 0 100 18c1.5 0 2-1 1.4-2.2-.6-1.3.2-2.8 1.8-2.8H17a4 4 0 004-4c0-5.2-4-9-9-9z" /><circle cx="7.5" cy="11" r="1" fill="currentColor" /><circle cx="10.5" cy="7.5" r="1" fill="currentColor" /><circle cx="15" cy="7.5" r="1" fill="currentColor" /></I>
export const IconFlip = (p) => <I {...p}><path d="M8 3H5a2 2 0 00-2 2v14a2 2 0 002 2h3" /><path d="M16 3h3a2 2 0 012 2v14a2 2 0 01-2 2h-3" /><path d="M12 8v8" /><path d="m9 11 3-3 3 3" /><path d="m9 13 3 3 3-3" /></I>
export const IconRotate = (p) => <I {...p}><path d="M21 12a9 9 0 11-3-6.7" /><path d="M21 3v5h-5" /></I>
export const IconResize = (p) => <I {...p}><path d="M15 3v18M3 15l18-12" /></I>
export const IconCrown = (p) => <I {...p}><path d="m3 8 4 4 5-7 5 7 4-4v9H3z" /></I>
export const IconPlay = (p) => <I {...p}><path d="M6 4l14 8-14 8z" /></I>
export const IconStore = (p) => <I {...p}><path d="M4 9l1-5h14l1 5" /><path d="M4 9h16v11H4z" /><path d="M9 20v-6h6v6" /></I>
export const IconTrend = (p) => <I {...p}><path d="m3 17 6-6 4 4 8-8" /><path d="M15 7h6v6" /></I>
export const IconEye = (p) => <I {...p}><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" /><circle cx="12" cy="12" r="3" /></I>
export const IconClock = (p) => <I {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></I>
export const IconShield = (p) => <I {...p}><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /></I>
export const IconDroplet = (p) => <I {...p}><path d="M12 3s6 6.5 6 11a6 6 0 11-12 0c0-4.5 6-11 6-11z" /></I>
export const IconRefresh = (p) => <I {...p}><path d="M20 11A8 8 0 005.6 6.6L4 8" /><path d="M4 13a8 8 0 0014.4 4.4L20 16" /><path d="M4 3v5h5" /><path d="M20 21v-5h-5" /></I>
export const IconInfo = (p) => <I {...p}><circle cx="12" cy="12" r="9" /><path d="M12 11v5" /><circle cx="12" cy="8" r="0.5" fill="currentColor" /></I>
export const IconEdit = (p) => <I {...p}><path d="M17 3a2.8 2.8 0 114 4L8 20l-5 1 1-5z" /></I>
export const IconArrowRight = (p) => <I {...p}><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></I>
