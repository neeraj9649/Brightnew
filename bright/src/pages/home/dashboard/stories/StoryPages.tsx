import { Helmet } from "react-helmet-async";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { LuArrowLeft, LuMapPin } from "react-icons/lu";
import type { TravellerStory, TravellerStoryCard } from "../../../../types/story";
import { useStoriesApi } from "../../../../services/common/stories";
import StoryReelCard from "./StoryReelCard";

const PAGE_SIZE = 24;
const pageClass = "min-h-[55vh] bg-[#fcf8f2] px-4 py-12 text-ink sm:px-6 sm:py-16";
const buttonClass = "inline-flex items-center gap-2 rounded-full border border-gold px-5 py-2.5 text-sm font-semibold hover:bg-gold/15";

export function StoriesPage() {
  const [params] = useSearchParams();
  const location = params.get("location")?.trim();
  const pageNumber = Number(params.get("page") || "1");
  const page = Number.isSafeInteger(pageNumber) && pageNumber > 0 ? pageNumber : 1;
  const filters = new URLSearchParams();
  if (location) filters.set("location", location);
  if (params.get("home") === "true") filters.set("home", "true");
  const request = new URLSearchParams(filters);
  request.set("offset", String((page - 1) * PAGE_SIZE));
  request.set("limit", String(PAGE_SIZE + 1));
  const { data, error } = useStoriesApi<TravellerStoryCard[]>(`?${request}`);
  const title = location ? `Traveller Stories from ${location}` : "Traveller Stories";
  const pagePath = (next: number) => `/stories?${new URLSearchParams({ ...Object.fromEntries(filters), page: String(next) })}`;

  return (
    <section className={pageClass}>
      <Helmet><title>{title} | Bright Wings Travel</title></Helmet>
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-8 font-heading text-4xl sm:text-5xl">{title}</h1>
        {error && <p role="alert">{error}</p>}
        {!data && !error && <p role="status">Loading traveller stories…</p>}
        {data?.length === 0 && <p>No stories to show.</p>}
        {data && <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
          {data.slice(0, PAGE_SIZE).map((story) => <StoryReelCard key={story.id} story={story} />)}
        </div>}
        {(page > 1 || (data?.length ?? 0) > PAGE_SIZE) && <nav className="mt-8 flex gap-3" aria-label="Story pages">
          {page > 1 && <Link className={buttonClass} to={pagePath(page - 1)}>Previous</Link>}
          {(data?.length ?? 0) > PAGE_SIZE && <Link className={buttonClass} to={pagePath(page + 1)}>Next</Link>}
        </nav>}
      </div>
    </section>
  );
}

export function StoryDetailPage() {
  const { id } = useParams();
  const { data: story, error } = useStoriesApi<TravellerStory>(`/${encodeURIComponent(id ?? "")}`);

  const video = story?.videos[0];

  return (
    <section className={pageClass}>
      <Helmet><title>{story?.title ?? "Traveller Story"} | Bright Wings Travel</title></Helmet>
      <div className="mx-auto max-w-5xl">
        <Link className={buttonClass} to={story ? `/stories?${new URLSearchParams({ location: story.location })}` : "/stories"}>
          <LuArrowLeft aria-hidden /> Traveller Stories
        </Link>
        {error && <p className="mt-8" role="alert">{error}</p>}
        {!story && !error && <p className="mt-8" role="status">Loading story…</p>}
        {story && <article className="mt-6 rounded-3xl border border-[#e9dac1] bg-[#fffdfa] p-5 sm:p-8">
          <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-10">
            {video ? (
              <video src={video} controls playsInline preload="none" poster={story.thumbnail}
                aria-label={`${story.title} video`} className="aspect-[3/4] w-full max-w-sm rounded-2xl bg-ink object-contain" />
            ) : (
              <img src={story.thumbnail} alt="" className="aspect-[3/4] w-full max-w-sm rounded-2xl object-cover" />
            )}
            <div className="min-w-0">
              <p className="flex items-center gap-2 text-sm font-semibold"><LuMapPin className="text-gold" aria-hidden />{story.location}</p>
              <h1 className="mb-5 mt-2 font-heading text-4xl [overflow-wrap:anywhere] sm:text-5xl">{story.title}</h1>
              <p className="whitespace-pre-wrap leading-relaxed [overflow-wrap:anywhere]">{story.description}</p>
            </div>
          </div>
        </article>}
      </div>
    </section>
  );
}
