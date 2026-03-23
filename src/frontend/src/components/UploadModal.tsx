import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Film, ImageIcon, Loader2, Upload, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { ExternalBlob } from "../backend";
import { SUBJECT_CONFIG } from "../data/sampleVideos";
import { useCreateVideo } from "../hooks/useQueries";

interface UploadModalProps {
  open: boolean;
  onClose: () => void;
}

const SUBJECTS = Object.keys(SUBJECT_CONFIG);

export default function UploadModal({ open, onClose }: UploadModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [subject, setSubject] = useState("");
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [thumbFile, setThumbFile] = useState<File | null>(null);
  const [videoProgress, setVideoProgress] = useState(0);
  const [thumbPreview, setThumbPreview] = useState("");
  const videoInputRef = useRef<HTMLInputElement>(null);
  const thumbInputRef = useRef<HTMLInputElement>(null);

  const createVideo = useCreateVideo();

  const handleThumbChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setThumbFile(file);
      setThumbPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !subject || !videoFile) {
      toast.error("Please fill in all required fields and select a video.");
      return;
    }

    try {
      const videoBytes = new Uint8Array(await videoFile.arrayBuffer());
      const videoBlob = ExternalBlob.fromBytes(videoBytes).withUploadProgress(
        (pct) => {
          setVideoProgress(pct);
        },
      );

      await createVideo.mutateAsync({
        id: `video-${Date.now()}`,
        title,
        description,
        subject,
        thumbnailUrl: thumbFile ? URL.createObjectURL(thumbFile) : "",
        video: videoBlob,
        likeCount: BigInt(0),
        viewCount: BigInt(0),
        videoLength: BigInt(0),
        createdAt: BigInt(Date.now()),
      });

      toast.success("Video uploaded successfully!");
      onClose();
      setTitle("");
      setDescription("");
      setSubject("");
      setVideoFile(null);
      setThumbFile(null);
      setThumbPreview("");
      setVideoProgress(0);
    } catch (_err) {
      toast.error("Upload failed. Please try again.");
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          data-ocid="upload.modal"
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            initial={{ scale: 0.95, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 20, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="w-full max-w-lg rounded-2xl border border-white/[0.1] overflow-hidden"
            style={{ background: "oklch(0.12 0.02 264)" }}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08]">
              <div>
                <h2 className="text-base font-bold text-foreground font-display">
                  Upload Study Video
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Share your knowledge with Mica City students
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="w-8 h-8"
                onClick={onClose}
                data-ocid="upload.close_button"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Title *
                </Label>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="E.g. Calculus Made Simple: Derivatives"
                  className="bg-white/[0.05] border-white/[0.1] text-sm"
                  data-ocid="upload.input"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Description
                </Label>
                <Textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="What will students learn in this video?"
                  className="bg-white/[0.05] border-white/[0.1] text-sm resize-none"
                  rows={3}
                  data-ocid="upload.textarea"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Subject *
                </Label>
                <Select value={subject} onValueChange={setSubject}>
                  <SelectTrigger
                    className="bg-white/[0.05] border-white/[0.1] text-sm"
                    data-ocid="upload.select"
                  >
                    <SelectValue placeholder="Choose a subject" />
                  </SelectTrigger>
                  <SelectContent>
                    {SUBJECTS.map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {/* Video upload */}
                <button
                  type="button"
                  className="border border-dashed border-white/[0.15] rounded-xl p-4 flex flex-col items-center gap-2 cursor-pointer hover:border-primary/50 hover:bg-primary/[0.04] transition-colors"
                  onClick={() => videoInputRef.current?.click()}
                  data-ocid="upload.dropzone"
                >
                  <Film className="w-7 h-7 text-muted-foreground" />
                  <span className="text-xs text-center text-muted-foreground">
                    {videoFile
                      ? `${videoFile.name.slice(0, 20)}…`
                      : "Click to select video"}
                  </span>
                  {videoProgress > 0 && videoProgress < 100 && (
                    <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all"
                        style={{ width: `${videoProgress}%` }}
                      />
                    </div>
                  )}
                  <input
                    ref={videoInputRef}
                    type="file"
                    accept="video/*"
                    className="hidden"
                    onChange={(e) => setVideoFile(e.target.files?.[0] || null)}
                  />
                </button>

                {/* Thumbnail upload */}
                <button
                  type="button"
                  className="border border-dashed border-white/[0.15] rounded-xl p-4 flex flex-col items-center gap-2 cursor-pointer hover:border-primary/50 hover:bg-primary/[0.04] transition-colors overflow-hidden"
                  onClick={() => thumbInputRef.current?.click()}
                  data-ocid="upload.upload_button"
                >
                  {thumbPreview ? (
                    <img
                      src={thumbPreview}
                      alt="Thumbnail preview"
                      className="w-full h-full object-cover rounded-lg"
                    />
                  ) : (
                    <>
                      <ImageIcon className="w-7 h-7 text-muted-foreground" />
                      <span className="text-xs text-center text-muted-foreground">
                        Click for thumbnail
                      </span>
                    </>
                  )}
                  <input
                    ref={thumbInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleThumbChange}
                  />
                </button>
              </div>

              <div className="flex gap-3 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1 border-white/[0.1] hover:bg-white/[0.05]"
                  onClick={onClose}
                  data-ocid="upload.cancel_button"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                  disabled={createVideo.isPending}
                  data-ocid="upload.submit_button"
                >
                  {createVideo.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Uploading…
                    </>
                  ) : (
                    <>
                      <Upload className="w-4 h-4 mr-2" />
                      Upload Video
                    </>
                  )}
                </Button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
