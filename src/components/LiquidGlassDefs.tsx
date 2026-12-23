/**
 * Inline SVG optical refraction filters powering Apple-style borderless Liquid Glass.
 * Chromium/Android WebView applies these via `backdrop-filter: url(#liquid-glass-refract)`
 * so background cards and filigree physically bend along the edges of glass cards and pills.
 * Browsers without SVG backdrop-filter support gracefully fall back to blur + saturate.
 */
export function LiquidGlassDefs() {
  return (
    <svg
      aria-hidden="true"
      width="0"
      height="0"
      style={{
        position: 'fixed',
        width: 0,
        height: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      <defs>
        {/* Card-scale liquid glass edge refraction */}
        <filter
          id="liquid-glass-refract"
          x="-10%"
          y="-10%"
          width="120%"
          height="120%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.012 0.016"
            numOctaves="2"
            seed="7"
            result="turbulence"
          />
          <feGaussianBlur
            in="turbulence"
            stdDeviation="2.5"
            result="softMap"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="softMap"
            scale="22"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>

        {/* Pill / button-scale tighter lens refraction */}
        <filter
          id="liquid-glass-pill"
          x="-15%"
          y="-15%"
          width="130%"
          height="130%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.02 0.024"
            numOctaves="2"
            seed="11"
            result="turbulence"
          />
          <feGaussianBlur
            in="turbulence"
            stdDeviation="1.8"
            result="softMap"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="softMap"
            scale="14"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}
