import { Eye, Heart, Play } from "lucide-react";
import { motion } from "motion/react";
import type { Video } from "../backend";
import type { SampleVideo } from "../data/sampleVideos";
import { SUBJECT_CONFIG, formatCount } from "../data/sampleVideos";

interface VideoCardProps {
  video: SampleVideo | Video;
  onClick: () => void;
  index?: number;
}

function isSampleVideo(v: SampleVideo | Video): v is SampleVideo {
  return typeof (v as SampleVideo).videoUrl === "string";
}

export default function VideoCard({
  video,
  onClick,
  index = 0,
}: VideoCardProps) {
  const subject = video.subject;
  const config = SUBJECT_CONFIG[subject] || {
    color: "#7C3AED",
    bgGradient: "from-purple-900 to-slate-950",
    icon: "📚",
  };

  const thumbnailUrl = isSampleVideo(video)
    ? video.thumbnailUrl
    : video.thumbnailUrl || "";
  const viewCount = isSampleVideo(video)
    ? video.viewCount
    : Number(video.viewCount);
  const likeCount = isSampleVideo(video)
    ? video.likeCount
    : Number(video.likeCount);
  const author = isSampleVideo(video) ? video.author : "Instructor";
  const authorAvatar = isSampleVideo(video)
    ? video.authorAvatar
    : subject.slice(0, 2).toUpperCase();
  const duration = isSampleVideo(video) ? video.duration : "~1:00";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.06, ease: "easeOut" }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="group relative shrink-0 w-[200px] sm:w-[220px] cursor-pointer rounded-xl overflow-hidden bg-card shadow-card hover:shadow-card-hover transition-shadow duration-300"
      onClick={onClick}
      data-ocid="video.card"
    >
      <div className="relative aspect-[16/9] overflow-hidden">
        {thumbnailUrl ? (
          <img
            src={thumbnailUrl}
            alt={video.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
        ) : (
          <div
            className={`w-full h-full bg-gradient-to-br ${config.bgGradient} flex items-center justify-center`}
          >
            <span className="text-4xl opacity-60">{config.icon}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center">
            <Play className="w-5 h-5 text-white fill-white ml-0.5" />
          </div>
        </div>
        <div className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/70 text-[10px] font-medium text-white">
          {duration}
        </div>
        <div
          className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide"
          style={{
            backgroundColor: `${config.color}33`,
            color: config.color,
            border: `1px solid ${config.color}44`,
          }}
        >
          {subject}
        </div>
      </div>

      <div className="p-2.5">
        <h3 className="text-xs font-semibold text-foreground line-clamp-2 leading-tight mb-2">
          {video.title}
        </h3>
        <div className="flex items-center gap-2 text-[10px] text-muted-foreground mb-2">
          <span className="flex items-center gap-0.5">
            <Eye className="w-3 h-3" />
            {formatCount(viewCount)}
          </span>
          <span className="flex items-center gap-0.5">
            <Heart className="w-3 h-3" />
            {formatCount(likeCount)}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <div
            className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold text-white shrink-0"
            style={{ backgroundColor: `${config.color}80` }}
          >
            {authorAvatar}
          </div>
          <span className="text-[10px] text-muted-foreground truncate">
            {author}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
