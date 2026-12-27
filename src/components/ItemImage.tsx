import { useState } from 'react'
import type { MenuCategory } from '../data/menu'
import { DishArt } from './TurntableIllustrations'

interface ItemImageProps {
  /** Public path to the photo (e.g. /images/chapman.jpg). */
  src: string
  alt: string
  itemId: string
  kind: MenuCategory
  className?: string
  imgClassName?: string
}

/**
 * Photo thumbnail with a graceful drawn fallback. The image stays transparent
 * until it has fully loaded, and is removed on error, so a missing file never
 * shows a broken-image icon.
 */
export function ItemImage({
  src,
  alt,
  itemId,
  kind,
  className,
  imgClassName,
}: ItemImageProps) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)

  const backdrop =
    kind === 'drinks'
      ? 'bg-[radial-gradient(120%_120%_at_20%_0%,#FBEBD5_0%,#F0D8BC_55%,#E2C2A0_100%)]'
      : 'bg-[radial-gradient(120%_120%_at_20%_0%,#F2E8D2_0%,#E5D5B7_55%,#D2BD96_100%)]'

  return (
    <div className={`relative overflow-hidden ${backdrop} ${className ?? ''}`}>
      <DishArt
        id={itemId}
        kind={kind}
        className="absolute inset-0 h-full w-full p-0.5"
      />
      {src && !failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          draggable={false}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-500 ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName ?? ''}`}
        />
      ) : null}
    </div>
  )
}
