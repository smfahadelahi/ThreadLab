import React from 'react'
import GarmentVisual, { stageBgStyle } from './GarmentVisual'

export default function DesignThumb({ design, side = 'front', className = '', showBrand = false }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl ${className}`} style={stageBgStyle(design)}>
      <div className="absolute inset-0 flex items-center justify-center p-3">
        <div className="w-full max-w-[240px]">
          <GarmentVisual design={design} side={side} showBrand={showBrand} />
        </div>
      </div>
    </div>
  )
}
