import { useCallback, useState } from "react";
import { FaPlay } from "react-icons/fa";
import type { StoryItem } from "../../../data/home";
import VideoLightbox from "./VideoLightbox";

interface StoryCardProps {
  story: StoryItem;
}

const frame = "relative aspect-[235/192] overflow-hidden rounded-[14px] shadow-[0_10px_24px_-10px_rgba(20,25,60,0.45)]";

/** Testimonial video card. Play opens the story fullscreen when `story.video` is set. */
const StoryCard = ({ story: { poster, video, quote } }: StoryCardProps) => {
  const [playing, setPlaying] = useState(false);
  const close = useCallback(() => setPlaying(false), []);

  return (
    <figure className={`group ${frame} bg-[#efe3cf]`}>
      <img src={poster} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 via-55% to-transparent" aria-hidden />

      {/* Whole card is the play target; inert until story.video is set */}
      <button
        type="button"
        disabled={!video}
        onClick={() => setPlaying(true)}
        aria-label={`Play video: ${quote}`}
        className="peer absolute inset-0 z-10 cursor-pointer disabled:cursor-default"
      />
      <span
        className="pointer-events-none absolute left-1/2 top-[44%] grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow-md transition-transform group-hover:scale-110 peer-disabled:group-hover:scale-100"
        aria-hidden
      >
        <FaPlay className="ml-0.5 text-[11px]" />
      </span>

      <figcaption className="absolute inset-x-0 bottom-0 px-3.5 pb-3 text-white">
        <span className="block font-heading text-[26px] leading-[0.6] text-gold" aria-hidden>
          &ldquo;
        </span>
        <blockquote className="mt-1 max-w-[62%] pb-1 text-[13px] font-medium leading-[1.35]">&ldquo;{quote}&rdquo;</blockquote>
      </figcaption>

      {playing && video && <VideoLightbox src={video} poster={poster} title={quote} onClose={close} />}
    </figure>
  );
};

export default StoryCard;
