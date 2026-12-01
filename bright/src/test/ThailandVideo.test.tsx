import { fireEvent, render, screen, within } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { stories } from "../data/home";
import StoryCard from "../modules/home/components/StoryCard";

it("opens the Thailand video with playback controls and its poster", () => {
  const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
  const story = stories.find(({ id }) => id === "thailand")!;
  const { unmount } = render(<StoryCard story={story} />);

  try {
    fireEvent.click(screen.getByRole("button", { name: /play video: Thailand/i }));
    const dialog = screen.getByRole("dialog");
    const video = within(dialog).getByLabelText(story.quote);
    expect(video).toHaveAttribute("src", "/videos/thailand_full_video.MP4");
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
