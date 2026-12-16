type Props = {
  src: string; alt: string; w?: number; h?: number; sizes?: string; eager?: boolean;
  className?: string; pos?: string;
};

/* Local WebP with a small variant for phones. Dimensions are always set to avoid layout shift. */
export default function Pic({ src, alt, w = 1600, h = 1067, sizes = "(max-width: 1099px) 100vw, 60vw", eager, className, pos }: Props) {
  return (
    <img
      src={`/img/${src}.webp`}
      srcSet={`/img/${src}-sm.webp 760w, /img/${src}.webp ${w}w`}
      sizes={sizes}
      alt={alt}
      width={w}
      height={h}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
      className={className}
      style={pos ? { objectPosition: pos } : undefined}
    />
  );
}
