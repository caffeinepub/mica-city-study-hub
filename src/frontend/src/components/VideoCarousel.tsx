import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import type { Video } from "../backend";
import type { SampleVideo } from "../data/sampleVideos";
import VideoCard from "./VideoCard";

interface VideoCarouselProps {
  label: string;
  subjectColor: string;
  videos: (SampleVideo | Video)[];
  onVideoClick: (
    video: SampleVideo | Video,
    allVideos: (SampleVideo | Video)[],
  ) => void;
}

export default function VideoCarousel({
  label,
  subjectColor,
  videos,
  onVideoClick,
}: VideoCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir === "right" ? 460 : -460,
      behavior: "smooth",
    });
  };

  if (videos.length === 0) return null;

  return (
    <section className="mb-10">
      <div className="flex items-center justify-between mb-4 px-4 md:px-6">
        <div className="flex items-center gap-3">
          <div
            className="w-1 h-5 rounded-full"
            style={{ backgroundColor: subjectColor }}
          />
          <h2 className="text-sm font-bold tracking-widest uppercase text-foreground/90">
            {label}
          </h2>
        </div>
        <button
          type="button"
          className="flex items-center gap-1 text-xs font-medium transition-colors hover:opacity-80"
          style={{ color: subjectColor }}
          data-ocid="video.link"
        >
          View All <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="relative group/carousel">
        <button
          type="button"
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-black/60 border border-white/10 backdrop-blur-sm flex items-center justify-center text-white opacity-0 group-hover/carousel:opacity-100 transition-opacity -translate-x-2 hover:bg-black/80 ml-1"
          data-ocid="video.pagination_prev"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div
          ref={scrollRef}
          className="flex gap-3 px-4 md:px-6 overflow-x-auto scrollbar-hide pb-2"
        >
          {videos.map((video, i) => (
            <VideoCard
              key={video.id}
              video={video}
              index={i}
              onClick={() => onVideoClick(video, videos)}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-black/60 border border-white/10 backdrop-blur-sm flex items-center justify-center text-white opacity-0 group-hover/carousel:opacity-100 transition-opacity translate-x-2 hover:bg-black/80 mr-1"
          data-ocid="video.pagination_next"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        <div className="absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-background to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-6 bg-gradient-to-l from-background to-transparent pointer-events-none" />
      </div>
    </section>
  );
}
