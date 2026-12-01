import { useCallback, useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { IoClose, IoArrowBack, IoArrowForward, IoDownloadOutline } from "react-icons/io5"
import { MdRotateLeft, MdRotateRight } from "react-icons/md"

export interface GalleryImage {
  src: string
  thumb?: string
  alt?: string
  caption?: string
}

export interface ImageGalleryProps {
  images: GalleryImage[]
  open: boolean
  onClose: () => void
  initialIndex?: number
  /** feature toggles — all default true */
  showNav?: boolean
  showCounter?: boolean
  showDownload?: boolean
  showRotate?: boolean
  showThumbnails?: boolean
}

const btn = "p-2 text-white/80 hover:text-white transition cursor-pointer disabled:opacity-30 disabled:cursor-default"
const arrow = `${btn} absolute z-10 grid h-11 w-11 place-items-center rounded-full bg-black/60 hover:bg-black/90`

const ImageGallery = ({
  images,
  open,
  onClose,
  initialIndex = 0,
  showNav = true,
  showCounter = true,
  showDownload = true,
  showRotate = true,
  showThumbnails = true,
}: ImageGalleryProps) => {
  const [index, setIndex] = useState(initialIndex)
  const [rotation, setRotation] = useState(0)
  const total = images.length
  const canNavigate = showNav && total > 1
  const closeButton = useRef<HTMLButtonElement>(null)
  const currentIndex = images[index] ? index : 0

  const go = useCallback(
    (dir: 1 | -1) => {
      setIndex((i) => ((i < total ? i : 0) + dir + total) % total)
      setRotation(0)
    },
    [total]
  )

  // reset on open
  useEffect(() => {
    if (open) {
      setIndex(initialIndex)
      setRotation(0)
    }
  }, [open, initialIndex])

  useEffect(() => {
    if (!open || total === 0) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      if (canNavigate && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
        e.preventDefault()
        go(e.key === "ArrowRight" ? 1 : -1)
      }
    }
    window.addEventListener("keydown", onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose, go, canNavigate, total])

  useEffect(() => {
    if (!open || total === 0) return
    const previous = document.activeElement
    closeButton.current?.focus()
    return () => {
      if (previous instanceof HTMLElement) previous.focus()
    }
  }, [open, total])

  if (!open || total === 0) return null
  const current = images[currentIndex]

  return createPortal(
    <div className="fixed inset-0 z-[1000] bg-black/95 flex flex-col select-none" role="dialog" aria-modal="true" aria-label="Photo gallery">
      {/* toolbar */}
      <div className="flex items-center justify-between px-4 h-14 text-white shrink-0">
        <span className="text-sm" aria-live="polite">{showCounter && `${currentIndex + 1} / ${total}`}</span>
        <div className="flex items-center gap-1">
          {showRotate && (
            <>
              <button className={btn} aria-label="Rotate left" onClick={() => setRotation((r) => r - 90)}><MdRotateLeft size={22} /></button>
              <button className={btn} aria-label="Rotate right" onClick={() => setRotation((r) => r + 90)}><MdRotateRight size={22} /></button>
            </>
          )}
          {showDownload && (
            <a className={btn} aria-label="Download" href={current.src} download target="_blank" rel="noreferrer"><IoDownloadOutline size={22} /></a>
          )}
          <button ref={closeButton} type="button" className={btn} aria-label="Close gallery" onClick={onClose}><IoClose size={24} /></button>
        </div>
      </div>

      {/* stage */}
      <div className="flex-1 min-h-0 relative flex items-center justify-center px-14">
        {canNavigate && (
          <button type="button" className={`${arrow} left-2`} aria-label="Previous photo" onClick={() => go(-1)}><IoArrowBack size={24} /></button>
        )}
        <img
          key={current.src}
          src={current.src}
          alt={current.alt ?? ""}
          className="max-h-full max-w-full object-contain transition-transform duration-300"
          style={{ transform: `rotate(${rotation}deg)` }}
        />
        {canNavigate && (
          <button type="button" className={`${arrow} right-2`} aria-label="Next photo" onClick={() => go(1)}><IoArrowForward size={24} /></button>
        )}
      </div>

      {current.caption && <p className="text-center text-white/90 text-sm px-4 py-2 shrink-0">{current.caption}</p>}

      {/* thumbnails */}
      {showThumbnails && total > 1 && (
        <div className="flex justify-center gap-1 px-4 py-2 overflow-x-auto shrink-0">
          {images.map((img, i) => (
            <button
              key={img.src + i}
              type="button"
              aria-label={img.alt ? `View ${img.alt}` : `View photo ${i + 1}`}
              aria-current={i === currentIndex ? "true" : undefined}
              onClick={() => { setIndex(i); setRotation(0) }}
              className={`shrink-0 w-24 h-16 rounded-sm overflow-hidden border-2 cursor-pointer transition ${i === currentIndex ? "border-gold" : "border-transparent opacity-70 hover:opacity-100"}`}
            >
              <img src={img.thumb ?? img.src} alt="" loading="lazy" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>,
    document.body
  )
}

export default ImageGallery
