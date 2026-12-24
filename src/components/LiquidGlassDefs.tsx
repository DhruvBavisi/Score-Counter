/**
 * Mobile-reliable Apple Liquid Glass / Water-Drop Meniscus optical filters.
 * Uses precomputed signed-distance-field (SDF) normal maps (/lens-map-card.png & /lens-map-pill.png):
 *   - Neutral gray (128,128) center = zero distortion, crystal-clear text
 *   - Curved perimeter & rounded corners = smooth spherical bend
 * Single-pass <feDisplacementMap> is far more reliable on mobile Chromium & Android WebView
 * than multi-pass feColorMatrix + feBlend pipelines.
 * Browsers without SVG backdrop-filter support (e.g., iOS Safari) fall back to crisp blur + meniscus rim.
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
        <filter
          id="liquid-glass-refract"
          x="0%"
          y="0%"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feImage
            href="/lens-map-card.png"
            x="0"
            y="0"
            width="100%"
            height="100%"
            preserveAspectRatio="none"
            result="lensMap"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="lensMap"
            scale="14"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>

        <filter
          id="liquid-glass-pill"
          x="0%"
          y="0%"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feImage
            href="/lens-map-pill.png"
            x="0"
            y="0"
            width="100%"
            height="100%"
            preserveAspectRatio="none"
            result="pillMap"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="pillMap"
            scale="10"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}
