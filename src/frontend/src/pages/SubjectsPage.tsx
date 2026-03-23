import { ArrowRight, BookOpen } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import type { Video } from "../backend";
import StoriesPlayer from "../components/StoriesPlayer";
import VideoCarousel from "../components/VideoCarousel";
import { SAMPLE_VIDEOS, SUBJECT_CONFIG } from "../data/sampleVideos";
import type { SampleVideo } from "../data/sampleVideos";
import { useAllVideos, useSubjects } from "../hooks/useQueries";

export default function SubjectsPage() {
  const { data: backendVideos } = useAllVideos();
  const { data: backendSubjects } = useSubjects();
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [playerState, setPlayerState] = useState<{
    videos: (SampleVideo | Video)[];
    startIndex: number;
  } | null>(null);

  const allVideos = (
    backendVideos && backendVideos.length > 0 ? backendVideos : SAMPLE_VIDEOS
  ) as (SampleVideo | Video)[];
  const subjects =
    backendSubjects && backendSubjects.length > 0
      ? backendSubjects
      : Object.keys(SUBJECT_CONFIG);

  const filteredVideos = selectedSubject
    ? allVideos.filter((v) => v.subject === selectedSubject)
    : [];

  const openPlayer = (
    video: SampleVideo | Video,
    playlist: (SampleVideo | Video)[],
  ) => {
    const idx = playlist.findIndex((v) => v.id === video.id);
    setPlayerState({ videos: playlist, startIndex: Math.max(0, idx) });
  };

  return (
    <main
      className="min-h-screen px-4 md:px-6 pt-10 pb-16"
      data-ocid="subjects.page"
    >
      <div className="max-w-screen-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 mb-2">
            <BookOpen className="w-5 h-5 text-primary" />
            <span className="text-xs font-bold tracking-widest uppercase text-primary">
              All Subjects
            </span>
          </div>
          <h1 className="text-3xl font-bold font-display text-foreground">
            Choose Your Subject
          </h1>
          <p className="text-muted-foreground text-sm mt-2">
            Tap a subject to explore bite-sized study videos curated for Mica
            City students.
          </p>
        </motion.div>

        <div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-10"
          data-ocid="subjects.list"
        >
          {subjects.map((subject, i) => {
            const config = SUBJECT_CONFIG[subject];
            if (!config) return null;
            const count = allVideos.filter((v) => v.subject === subject).length;
            const isActive = selectedSubject === subject;

            return (
              <motion.button
                key={subject}
                type="button"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
                whileHover={{ y: -4, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelectedSubject(isActive ? null : subject)}
                className={`relative rounded-2xl p-5 text-left transition-all duration-300 overflow-hidden group ${isActive ? "ring-2 ring-offset-0" : "hover:ring-1 ring-white/[0.08]"}`}
                style={{
                  background: isActive
                    ? `linear-gradient(135deg, ${config.color}30, ${config.color}10)`
                    : "linear-gradient(135deg, oklch(0.14 0.022 264), oklch(0.12 0.018 264))",
                  boxShadow: isActive
                    ? `0 0 20px ${config.color}30`
                    : undefined,
                }}
                data-ocid={`subjects.item.${i + 1}`}
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 30% 30%, ${config.color}15, transparent 60%)`,
                  }}
                />
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-3"
                  style={{ backgroundColor: `${config.color}22` }}
                >
                  {config.icon}
                </div>
                <div className="font-bold text-sm text-foreground font-display mb-0.5">
                  {subject}
                </div>
                <div className="text-[11px] text-muted-foreground mb-3">
                  {count} videos
                </div>
                <div
                  className="flex items-center gap-1 text-[11px] font-semibold"
                  style={{ color: config.color }}
                >
                  Explore <ArrowRight className="w-3 h-3" />
                </div>
                {isActive && (
                  <div
                    className="absolute bottom-0 left-0 right-0 h-0.5"
                    style={{ backgroundColor: config.color }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>

        {selectedSubject && filteredVideos.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <VideoCarousel
              label={SUBJECT_CONFIG[selectedSubject]?.label || selectedSubject}
              subjectColor={SUBJECT_CONFIG[selectedSubject]?.color || "#7C3AED"}
              videos={filteredVideos}
              onVideoClick={openPlayer}
            />
          </motion.div>
        )}

        {selectedSubject && filteredVideos.length === 0 && (
          <div
            className="text-center py-12 text-muted-foreground"
            data-ocid="subjects.empty_state"
          >
            No videos for this subject yet. Check back soon!
          </div>
        )}
      </div>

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
