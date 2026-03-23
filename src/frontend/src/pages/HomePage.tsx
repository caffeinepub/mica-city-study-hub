import { Sparkles, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import type { Video } from "../backend";
import StoriesPlayer from "../components/StoriesPlayer";
import VideoCarousel from "../components/VideoCarousel";
import { SAMPLE_VIDEOS, SUBJECT_CONFIG } from "../data/sampleVideos";
import type { SampleVideo } from "../data/sampleVideos";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useAllVideos } from "../hooks/useQueries";

export default function HomePage() {
  const { identity } = useInternetIdentity();
  const { data: backendVideos } = useAllVideos();
  const [playerState, setPlayerState] = useState<{
    videos: (SampleVideo | Video)[];
    startIndex: number;
  } | null>(null);

  const principal = identity?.getPrincipal().toString();
  const firstName = principal ? "Explorer" : "Student";

  // Merge backend videos with sample videos
  const allVideos = useMemo<(SampleVideo | Video)[]>(() => {
    if (backendVideos && backendVideos.length > 0) return backendVideos;
    return SAMPLE_VIDEOS;
  }, [backendVideos]);

  // Group by subject
  const bySubject = useMemo(() => {
    const map: Record<string, (SampleVideo | Video)[]> = {};
    for (const v of allVideos) {
      if (!map[v.subject]) map[v.subject] = [];
      map[v.subject].push(v);
    }
    return map;
  }, [allVideos]);

  // "Popular" = top by view count
  const popular = useMemo(() => {
    return [...allVideos]
      .sort((a, b) => {
        const aViews =
          typeof (a as SampleVideo).viewCount === "number"
            ? (a as SampleVideo).viewCount
            : Number((a as Video).viewCount);
        const bViews =
          typeof (b as SampleVideo).viewCount === "number"
            ? (b as SampleVideo).viewCount
            : Number((b as Video).viewCount);
        return bViews - aViews;
      })
      .slice(0, 8);
  }, [allVideos]);

  const openPlayer = (
    video: SampleVideo | Video,
    playlist: (SampleVideo | Video)[],
  ) => {
    const idx = playlist.findIndex((v) => v.id === video.id);
    setPlayerState({ videos: playlist, startIndex: Math.max(0, idx) });
  };

  const subjectEntries = Object.entries(bySubject);

  return (
    <main className="min-h-screen" data-ocid="home.page">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 md:px-6 pt-12 pb-10">
        {/* Background glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% -10%, oklch(0.49 0.27 284 / 0.15), transparent), radial-gradient(ellipse 60% 40% at 80% 50%, oklch(0.78 0.16 199 / 0.07), transparent)",
          }}
        />

        <div className="relative max-w-screen-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-xs font-semibold tracking-widest uppercase text-primary">
                Mica City Study Hub
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display text-foreground leading-tight mb-3">
              Hi {firstName},{" "}
              <span
                className="text-transparent bg-clip-text"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, oklch(0.49 0.27 284), oklch(0.78 0.16 199))",
                }}
              >
                ready to ace
              </span>{" "}
              your studies?
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base max-w-xl leading-relaxed">
              Short study videos — just like your favourite stories app, but for
              school. Watch, learn, and level up with{" "}
              <span className="text-foreground font-medium">Mica City's</span>{" "}
              best educators.
            </p>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15, ease: "easeOut" }}
            className="flex items-center gap-6 mt-6 flex-wrap"
          >
            {[
              { label: "Study Videos", value: `${allVideos.length}+` },
              { label: "Subjects", value: `${subjectEntries.length}` },
              { label: "Students", value: "2.4K" },
              { label: "Avg. Duration", value: "~90s" },
            ].map(({ label, value }) => (
              <div key={label} className="flex flex-col">
                <span className="text-xl font-bold font-display text-foreground">
                  {value}
                </span>
                <span className="text-[11px] text-muted-foreground tracking-wide uppercase">
                  {label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Popular section */}
      <VideoCarousel
        label="🔥 Popular Right Now"
        subjectColor="#E11D48"
        videos={popular}
        onVideoClick={openPlayer}
      />

      {/* Subject sections */}
      {subjectEntries.map(([subject, videos]) => {
        const config = SUBJECT_CONFIG[subject];
        if (!config) return null;
        return (
          <VideoCarousel
            key={subject}
            label={config.label}
            subjectColor={config.color}
            videos={videos}
            onVideoClick={openPlayer}
          />
        );
      })}

      {/* Stories Player */}
      {playerState && (
        <StoriesPlayer
          videos={playerState.videos}
          startIndex={playerState.startIndex}
          onClose={() => setPlayerState(null)}
        />
      )}
    </main>
  );
}
