import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { LuX } from "react-icons/lu";

interface VideoLightboxProps {
  src: string;
  poster?: string;
  title: string;
  onClose: () => void;
}

const VideoLightbox = ({ src, poster, title, onClose }: VideoLightboxProps) => {
  const boxRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const box = boxRef.current;
    box?.requestFullscreen?.().catch(() => {}); // falls back to the full-viewport overlay
    videoRef.current?.play()?.catch(() => {});

    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const onFsChange = () => !document.fullscreenElement && onClose(); // native exit (Esc / F11) closes too
    window.addEventListener("keydown", onKey);
    document.addEventListener("fullscreenchange", onFsChange);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("fullscreenchange", onFsChange);
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    };
  }, [onClose]);

  return createPortal(
    <div
      ref={boxRef}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {failed ? (
        <p role="alert" className="px-6 text-center text-white">This video couldn’t be loaded. Close the player and try again.</p>
      ) : (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          controls
          playsInline
          preload="metadata"
          aria-label={title}
          onError={() => setFailed(true)}
          className="h-full w-full object-contain"
        />
      )}

      <button
        type="button"
        onClick={onClose}
        aria-label="Close video"
        autoFocus
        className="absolute right-4 top-4 grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-white/15 text-2xl text-white backdrop-blur-sm transition-colors hover:bg-white/30"
      >
        <LuX />
      </button>
    </div>,
    document.body,
  );
};

export default VideoLightbox;
