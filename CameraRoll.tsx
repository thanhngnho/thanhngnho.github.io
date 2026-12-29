import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, X, Camera } from 'lucide-react'

const photos = [
  {
    src: './IMG_1466.jpeg',
    width: 2048,
    height: 1536,
    alt: 'Looking across Columbia’s campus from Low Steps toward the lit windows of Butler Library.',
    caption: 'My favorite seat on campus, especially at night.',
  },
  {
    src: './IMG_8241.jpeg',
    width: 1152,
    height: 1536,
    alt: 'Two friends in white flashing peace signs on Broadway at West 60th Street.',
    caption: 'Apparently we only know one pose.',
  },
  {
    src: './IMG_7563.jpeg',
    width: 1536,
    height: 1152,
    alt: 'A bowl of pasta on a candlelit table with two small plates.',
    caption: 'A very good reason to share.',
  },
  {
    src: './IMG_1637.jpeg',
    width: 2048,
    height: 1536,
    alt: 'Headlights streaking past apartment buildings and a crosswalk at dusk.',
    caption: 'I actually like this one blurry.',
  },
  {
    src: './IMG_6316.jpeg',
    width: 1280,
    height: 854,
    alt: 'A big group of friends together under birthday balloons.',
    caption: 'Everyone in one picture for once.',
  },
  {
    src: './IMG_8622.webp',
    width: 1536,
    height: 1152,
    alt: 'Four friends sitting by a window with city lights across the water.',
    caption: 'My friends and a pretty good view.',
  },
]

function Viewer({
  initial,
  onClose,
}: {
  initial: number
  onClose: () => void
}) {
  const [index, setIndex] = useState(initial)
  const ref = useRef<HTMLDialogElement>(null)
  const photo = photos[index]
  const move = (delta: number) =>
    setIndex((i) => (i + delta + photos.length) % photos.length)
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return (
    <dialog
      className="viewer"
      aria-label="My camera roll"
      ref={ref}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) ref.current?.close()
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') move(-1)
        if (event.key === 'ArrowRight') move(1)
      }}
    >
      <div className="viewer-bar">
        <span>
          {index + 1} / {photos.length}
        </span>
        <button aria-label="Close photo" onClick={() => ref.current?.close()}>
          <X />
        </button>
      </div>
      <img key={photo.src} src={photo.src} alt={photo.alt} />
      <div className="viewer-bar">
        <button aria-label="Previous photo" onClick={() => move(-1)}>
          <ArrowLeft />
        </button>
        <p aria-live="polite" aria-atomic="true">
          <span className="photo-sr">
            Photo {index + 1} of {photos.length}. {photo.alt}{' '}
          </span>
          {photo.caption}
        </p>
        <button aria-label="Next photo" onClick={() => move(1)}>
          <ArrowRight />
        </button>
      </div>
    </dialog>
  )
}

export function CameraRoll() {
  const [selected, select] = useState<number | null>(null)
  return (
    <section className="camera-roll" aria-labelledby="roll-title">
      <h2 id="roll-title">
        <Camera size={20} aria-hidden="true" /> From my camera roll
      </h2>
      <div className="photos">
        {photos.map(({ src, alt, width, height }, i) => (
          <button
            key={src}
            onClick={() => select(i)}
            aria-haspopup="dialog"
            aria-label={'Enlarge photo ' + (i + 1) + '. ' + alt}
            style={{
              flexGrow: width / height,
              flexBasis: `calc(var(--frame) * ${width / height})`,
            }}
          >
            <img
              src={src}
              alt={alt}
              width={width}
              height={height}
              loading="lazy"
              decoding="async"
            />
          </button>
        ))}
      </div>
      {selected !== null && (
        <Viewer initial={selected} onClose={() => select(null)} />
      )}
    </section>
  )
}
