import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ChevronDown,
  ChevronUp,
  Heart,
  MessageCircle,
  Send,
  Share2,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Video } from "../backend";
import type { SampleVideo } from "../data/sampleVideos";
import { SUBJECT_CONFIG, formatCount } from "../data/sampleVideos";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useAddComment,
  useComments,
  useIncrementView,
  useLikeVideo,
} from "../hooks/useQueries";

function isSampleVideo(v: SampleVideo | Video): v is SampleVideo {
  return typeof (v as SampleVideo).videoUrl === "string";
}

interface StoriesPlayerProps {
  videos: (SampleVideo | Video)[];
  startIndex: number;
  onClose: () => void;
}

export default function StoriesPlayer({
  videos,
  startIndex,
  onClose,
}: StoriesPlayerProps) {
  const [currentIndex, setCurrentIndex] = useState(startIndex);
  const [progress, setProgress] = useState(0);
  const [liked, setLiked] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const { identity } = useInternetIdentity();

  const current = videos[currentIndex];
  const config = SUBJECT_CONFIG[current?.subject || ""] || {
    color: "#7C3AED",
    bgGradient: "from-purple-900 to-slate-950",
    icon: "📚",
  };

  const videoId = current?.id || "";
  const { data: comments } = useComments(videoId);
  const likeMutation = useLikeVideo();
  const addCommentMutation = useAddComment();
  const incrementView = useIncrementView();

  const goNext = useCallback(() => {
    if (currentIndex < videos.length - 1) {
      setCurrentIndex((i) => i + 1);
      setProgress(0);
      setLiked(false);
    } else {
      onClose();
    }
  }, [currentIndex, videos.length, onClose]);

  const goPrev = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1);
      setProgress(0);
      setLiked(false);
    }
  }, [currentIndex]);

  useEffect(() => {
    if (showComments) return;
    setProgress(0);
    if (progressRef.current) clearInterval(progressRef.current);
    progressRef.current = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          goNext();
          return 0;
        }
        return p + 0.5;
      });
    }, 100);
    return () => {
      if (progressRef.current) clearInterval(progressRef.current);
    };
    // biome-ignore lint/correctness/useExhaustiveDependencies: goNext encapsulates currentIndex
  }, [showComments, goNext]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: run only when video changes
  useEffect(() => {
    if (videoId && current && !isSampleVideo(current)) {
      incrementView.mutate(videoId);
    }
  }, [videoId]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") goNext();
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") goPrev();
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [goNext, goPrev, onClose]);

  const handleLike = () => {
    setLiked((l) => !l);
    if (current && !isSampleVideo(current)) likeMutation.mutate(videoId);
  };

  const handleComment = () => {
    if (!commentText.trim()) return;
    if (current && !isSampleVideo(current)) {
      addCommentMutation.mutate({ videoId, text: commentText });
    }
    setCommentText("");
  };

  const thumbnailUrl =
    current && isSampleVideo(current)
      ? current.thumbnailUrl
      : (current as Video)?.thumbnailUrl || "";
  const videoUrl =
    current && isSampleVideo(current)
      ? current.videoUrl
      : (current as Video).video?.getDirectURL() || "";
  const viewCount =
    current && isSampleVideo(current)
      ? current.viewCount
      : Number((current as Video)?.viewCount || 0);
  const likeCount =
    current && isSampleVideo(current)
      ? current.likeCount
      : Number((current as Video)?.likeCount || 0);
  const author =
    current && isSampleVideo(current) ? current.author : "Instructor";

  if (!current) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm"
        data-ocid="player.modal"
      >
        <div className="relative w-full h-full max-w-[420px] mx-auto flex flex-col">
          {/* Progress bars */}
          <div className="absolute top-0 left-0 right-0 z-20 flex gap-1 p-3">
            {videos.map((v, i) => (
              <div
                key={v.id}
                className="flex-1 h-0.5 bg-white/20 rounded-full overflow-hidden"
              >
                <div
                  className="h-full bg-white rounded-full"
                  style={{
                    width:
                      i < currentIndex
                        ? "100%"
                        : i === currentIndex
                          ? `${progress}%`
                          : "0%",
                  }}
                />
              </div>
            ))}
          </div>

          {/* Top bar */}
          <div className="absolute top-6 left-0 right-0 z-20 flex items-center justify-between px-4 pt-2">
            <div className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                style={{ backgroundColor: `${config.color}99` }}
              >
                {config.icon}
              </div>
              <div>
                <div className="text-xs font-semibold text-white leading-tight">
                  {author}
                </div>
                <div className="text-[10px] text-white/60">
                  {current.subject}
                </div>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="w-8 h-8 text-white/80 hover:text-white hover:bg-white/10"
              onClick={onClose}
              data-ocid="player.close_button"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Video area */}
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            {videoUrl?.includes("youtube") ? (
              <iframe
                src={`${videoUrl}?autoplay=1&mute=0&controls=0&loop=1&modestbranding=1`}
                className="w-full h-full object-cover"
                allow="autoplay; fullscreen"
                title={current.title}
              />
            ) : videoUrl ? (
              // biome-ignore lint/a11y/useMediaCaption: short educational clips, no captions required
              <video
                src={videoUrl}
                autoPlay
                loop
                playsInline
                className="w-full h-full object-cover"
              />
            ) : (
              <div
                className={`w-full h-full bg-gradient-to-br ${config.bgGradient} flex items-center justify-center`}
              >
                {thumbnailUrl ? (
                  <img
                    src={thumbnailUrl}
                    alt={current.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-8xl opacity-30">{config.icon}</span>
                )}
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 pointer-events-none" />
          </motion.div>

          {/* Tap navigation: two invisible buttons covering left/right halves */}
          {!showComments && (
            <div className="absolute inset-0 z-10 flex">
              <button
                type="button"
                className="flex-1 outline-none"
                onClick={goPrev}
                aria-label="Previous video"
              />
              <button
                type="button"
                className="flex-1 outline-none"
                onClick={goNext}
                aria-label="Next video"
              />
            </div>
          )}

          {/* Right actions */}
          <div className="absolute right-3 bottom-32 z-20 flex flex-col items-center gap-5">
            <motion.button
              type="button"
              whileTap={{ scale: 1.3 }}
              onClick={handleLike}
              className="flex flex-col items-center gap-1"
              data-ocid="player.toggle"
            >
              <Heart
                className={`w-7 h-7 transition-colors ${liked ? "text-red-500 fill-red-500" : "text-white"}`}
              />
              <span className="text-[10px] text-white/80">
                {formatCount(likeCount + (liked ? 1 : 0))}
              </span>
            </motion.button>

            <button
              type="button"
              onClick={() => setShowComments(!showComments)}
              className="flex flex-col items-center gap-1"
              data-ocid="player.button"
            >
              <MessageCircle className="w-7 h-7 text-white" />
              <span className="text-[10px] text-white/80">
                {comments?.length || 0}
              </span>
            </button>

            <button
              type="button"
              className="flex flex-col items-center gap-1"
              data-ocid="player.button"
            >
              <Share2 className="w-7 h-7 text-white" />
              <span className="text-[10px] text-white/80">Share</span>
            </button>
          </div>

          {/* Bottom info */}
          <div className="absolute bottom-0 left-0 right-0 z-20 p-4 pb-6">
            <div
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide mb-2"
              style={{
                backgroundColor: `${config.color}33`,
                color: config.color,
              }}
            >
              {current.subject}
            </div>
            <h2 className="text-white font-bold text-base leading-snug mb-1 drop-shadow-lg">
              {current.title}
            </h2>
            <p className="text-white/70 text-xs line-clamp-2 leading-relaxed">
              {current.description}
            </p>
            <div className="flex items-center gap-3 mt-2 text-[11px] text-white/50">
              <span>{formatCount(viewCount)} views</span>
              <span>{formatCount(likeCount)} likes</span>
            </div>
          </div>

          {/* Nav arrows */}
          <button
            type="button"
            onClick={goPrev}
            disabled={currentIndex === 0}
            className="absolute left-1/2 top-16 -translate-x-1/2 z-20 text-white/40 hover:text-white disabled:opacity-0 transition-opacity"
            data-ocid="player.pagination_prev"
          >
            <ChevronUp className="w-6 h-6" />
          </button>
          <button
            type="button"
            onClick={goNext}
            disabled={currentIndex === videos.length - 1}
            className="absolute left-1/2 bottom-24 -translate-x-1/2 z-20 text-white/40 hover:text-white disabled:opacity-0 transition-opacity"
            data-ocid="player.pagination_next"
          >
            <ChevronDown className="w-6 h-6" />
          </button>

          {/* Comments drawer */}
          <AnimatePresence>
            {showComments && (
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 28, stiffness: 300 }}
                className="absolute bottom-0 left-0 right-0 z-30 rounded-t-2xl overflow-hidden"
                style={{
                  background: "oklch(0.12 0.02 264 / 0.98)",
                  height: "60%",
                }}
                data-ocid="player.panel"
              >
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.08]">
                  <h3 className="text-sm font-semibold text-foreground">
                    Comments ({comments?.length || 0})
                  </h3>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-7 h-7"
                    onClick={() => setShowComments(false)}
                    data-ocid="player.close_button"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
                <div
                  className="flex-1 overflow-y-auto px-4 py-3 space-y-3"
                  style={{ height: "calc(100% - 100px)" }}
                >
                  {(!comments || comments.length === 0) && (
                    <p
                      className="text-center text-muted-foreground text-sm py-6"
                      data-ocid="player.empty_state"
                    >
                      No comments yet. Be the first!
                    </p>
                  )}
                  {comments?.map((c) => (
                    <div
                      key={c.id.toString()}
                      className="flex items-start gap-2.5"
                    >
                      <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-bold text-primary shrink-0">
                        {c.author.toString().slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div className="text-[10px] text-muted-foreground mb-0.5">{`${c.author.toString().slice(0, 8)}...`}</div>
                        <div className="text-xs text-foreground">{c.text}</div>
                      </div>
                    </div>
                  ))}
                </div>
                {identity ? (
                  <div className="absolute bottom-0 left-0 right-0 flex gap-2 p-3 border-t border-white/[0.08]">
                    <Input
                      placeholder="Add a comment…"
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleComment()}
                      className="flex-1 bg-white/[0.06] border-white/[0.1] rounded-full h-9 text-xs"
                      data-ocid="player.input"
                    />
                    <Button
                      size="icon"
                      className="h-9 w-9 rounded-full bg-primary shrink-0"
                      onClick={handleComment}
                      data-ocid="player.submit_button"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                ) : (
                  <p className="text-center text-muted-foreground text-xs pb-3">
                    Login to comment
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Side nav desktop */}
        <button
          type="button"
          onClick={goPrev}
          disabled={currentIndex === 0}
          className="hidden lg:flex absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-20 transition-all text-white"
          data-ocid="player.pagination_prev"
        >
          <ChevronUp className="w-6 h-6 -rotate-90" />
        </button>
        <button
          type="button"
          onClick={goNext}
          disabled={currentIndex === videos.length - 1}
          className="hidden lg:flex absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-20 transition-all text-white"
          data-ocid="player.pagination_next"
        >
          <ChevronDown className="w-6 h-6 -rotate-90" />
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
