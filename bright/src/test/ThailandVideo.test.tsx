import { fireEvent, render, screen, within } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { stories } from "../data/home";
import StoryCard from "../modules/home/components/StoryCard";

it.each([
  ["dubai", /play video: Our Dubai/i, "/videos/DUBAI%20_%20Travel.mp4"],
  ["thailand", /play video: Thailand/i, "/videos/thailand_full_video.mp4"],
])("opens the %s video with playback controls and its poster", (id, buttonName, videoSrc) => {
  const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
  const story = stories.find((story) => story.id === id)!;
  const { unmount } = render(<StoryCard story={story} />);

  try {
    fireEvent.click(screen.getByRole("button", { name: buttonName }));
    const dialog = screen.getByRole("dialog");
    const video = within(dialog).getByLabelText(story.quote);
    expect(video).toHaveAttribute("src", videoSrc);
    expect(video).toHaveAttribute("poster", story.poster);
    expect(video).toHaveAttribute("controls");
    expect(play).toHaveBeenCalled();

    fireEvent.click(within(dialog).getByRole("button", { name: "Close video" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  } finally {
    unmount();
    play.mockRestore();
  }
});
