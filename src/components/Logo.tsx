type BrandMarkProps = {
  className?: string
  size?: number
}

export function BrandMark({ className = '', size = 44 }: BrandMarkProps) {
  return (
    <img
      className={`brand-mark ${className}`.trim()}
      src="/images/ingesofthn-logo-relieve.png"
      width={size}
      height={size}
      alt=""
      decoding="async"
    />
  )
}

export function Logo() {
  return (
    <span className="brand">
      <BrandMark />
      <span className="brand__text">
        <span className="brand__name">INGESOFTHN</span>
        <span className="brand__tag">Ingeniería &amp; software</span>
      </span>
    </span>
  )
}
