export type FramedProps = {
  src: string
  alt: string
  shape?: "rect" | "oval"
  /** transparent PNG of an ornate frame (optional) */
  frameSrc?: string
  /** how far the photo sits inside the PNG frame, e.g. "12%" */
  inset?: string
  className?: string
  eager?: boolean
}

const PictureFrame: React.FC<FramedProps> = ({ src, alt, shape = "rect", frameSrc, inset = "10%", className = "", eager = false }) => {
  const round = shape === "oval" ? "rounded-[50%]" : "rounded-sm"
  const loading = eager ? "eager" : "lazy"

  if (frameSrc) {
    return (
      <div className={`relative ${className}`}>
        <img src={src} alt={alt} loading={loading} decoding="async" style={{ inset }} className={`absolute object-cover ${round}`} />
        <img src={frameSrc} alt="" aria-hidden="true" className="pointer-events-none relative h-full w-full" />
      </div>
    )
  }
  return (
    <div className={`bg-bronze p-3 shadow-lg ${round} ${className}`}>
      <div className={`h-full w-full overflow-hidden border-4 border-cream/70 ${round}`}>
        <img src={src} alt={alt}
          loading={loading} decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
        />
      </div>
    </div>
  )
}

export default PictureFrame
