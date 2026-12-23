import manifest from '@/lib/images.json'

type Entry = [w: number, h: number, widths: number[]]
const images = manifest as unknown as Record<string, Entry>

export const src = (name: string, width: number, type = 'webp') => {
  const [, , widths] = images[name]
  return `/img/${name}-${widths.find((w) => w >= width) ?? widths[widths.length - 1]}.${type}`
}

type Props = {
  name: string
  alt?: string
  /** CSS width the picture is shown at, so phones fetch small files. */
  sizes: string
  className?: string
  priority?: boolean
  onLoad?: () => void
}

/** A resized AVIF or WebP picture. Pictures come from `npm run images`. */
export function Img({ name, alt = '', sizes, className, priority, onLoad }: Props) {
  const [w, h, widths] = images[name]
  const set = (type: string) => widths.map((x) => `/img/${name}-${x}.${type} ${x}w`).join(', ')
  return (
    <picture>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <img
        src={src(name, 640)}
        srcSet={set('webp')}
        sizes={sizes}
        width={w}
        height={h}
        alt={alt}
        className={className}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'low'}
        decoding="async"
        draggable={false}
        onLoad={onLoad}
      />
    </picture>
  )
}
