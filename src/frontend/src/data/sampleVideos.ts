export interface SampleVideo {
  id: string;
  title: string;
  description: string;
  subject: string;
  thumbnailUrl: string;
  videoUrl: string;
  viewCount: number;
  likeCount: number;
  author: string;
  authorAvatar: string;
  duration: string;
}

export const SUBJECT_CONFIG: Record<
  string,
  { color: string; bgGradient: string; icon: string; label: string }
> = {
  Math: {
    color: "#7C3AED",
    bgGradient: "from-purple-900 via-purple-800 to-purple-950",
    icon: "∑",
    label: "MATH MAVEN",
  },
  Science: {
    color: "#06B6D4",
    bgGradient: "from-cyan-900 via-cyan-800 to-slate-950",
    icon: "⚗",
    label: "SCIENCE SNAP",
  },
  History: {
    color: "#D97706",
    bgGradient: "from-amber-900 via-amber-800 to-stone-950",
    icon: "🏛",
    label: "HISTORY HIT",
  },
  English: {
    color: "#E11D48",
    bgGradient: "from-rose-900 via-rose-800 to-slate-950",
    icon: "📖",
    label: "ENGLISH EDGE",
  },
  Biology: {
    color: "#16A34A",
    bgGradient: "from-green-900 via-green-800 to-slate-950",
    icon: "🧬",
    label: "BIO BOOST",
  },
  Physics: {
    color: "#2563EB",
    bgGradient: "from-blue-900 via-blue-800 to-slate-950",
    icon: "⚡",
    label: "PHYSICS FLASH",
  },
  Chemistry: {
    color: "#EA580C",
    bgGradient: "from-orange-900 via-orange-800 to-slate-950",
    icon: "🔬",
    label: "CHEM CRASH",
  },
  Geography: {
    color: "#0D9488",
    bgGradient: "from-teal-900 via-teal-800 to-slate-950",
    icon: "🌍",
    label: "GEO GUIDE",
  },
};

export const SAMPLE_VIDEOS: SampleVideo[] = [
  {
    id: "sample-1",
    title: "Calculus Made Simple: Derivatives in 60 Seconds",
    description:
      "Learn the power rule and chain rule with visual examples. Perfect for exam prep!",
    subject: "Math",
    thumbnailUrl: "/assets/generated/thumb-math.dim_400x225.jpg",
    videoUrl: "https://www.youtube.com/embed/WUvTyaaNkzM",
    viewCount: 24500,
    likeCount: 1823,
    author: "Prof. Arjun Sharma",
    authorAvatar: "AS",
    duration: "1:02",
  },
  {
    id: "sample-2",
    title: "Algebra Basics: Solving Quadratic Equations Fast",
    description:
      "Master the quadratic formula with 3 easy tricks that stick in your memory.",
    subject: "Math",
    thumbnailUrl: "/assets/generated/thumb-math.dim_400x225.jpg",
    videoUrl: "https://www.youtube.com/embed/i7idZfS8t8w",
    viewCount: 18200,
    likeCount: 1341,
    author: "Dr. Priya Nair",
    authorAvatar: "PN",
    duration: "0:58",
  },
  {
    id: "sample-3",
    title: "Photosynthesis Explained: Light Reactions in 90s",
    description:
      "Understand the Calvin cycle and light-dependent reactions with animated diagrams.",
    subject: "Science",
    thumbnailUrl: "/assets/generated/thumb-science.dim_400x225.jpg",
    videoUrl: "https://www.youtube.com/embed/g78utcLQrJ4",
    viewCount: 31200,
    likeCount: 2456,
    author: "Ms. Leila Hassan",
    authorAvatar: "LH",
    duration: "1:32",
  },
  {
    id: "sample-4",
    title: "Newton's Laws Crash Course: Motion Mastery",
    description:
      "All three Newton's laws explained with real-world examples from daily life in Mica City.",
    subject: "Science",
    thumbnailUrl: "/assets/generated/thumb-science.dim_400x225.jpg",
    videoUrl: "https://www.youtube.com/embed/kKKM8Y-u7ds",
    viewCount: 27890,
    likeCount: 2100,
    author: "Prof. Arjun Sharma",
    authorAvatar: "AS",
    duration: "1:18",
  },
  {
    id: "sample-5",
    title: "The Rise of Mica City: Origins & Founding Story",
    description:
      "Discover how Mica City was founded in 1847 and the key figures who shaped its destiny.",
    subject: "History",
    thumbnailUrl: "/assets/generated/thumb-history.dim_400x225.jpg",
    videoUrl: "https://www.youtube.com/embed/ARJ8cAGm6JE",
    viewCount: 15600,
    likeCount: 1234,
    author: "Dr. Marcus Webb",
    authorAvatar: "MW",
    duration: "1:44",
  },
  {
    id: "sample-6",
    title: "World War II Timeline: Key Events Snapshot",
    description:
      "From 1939 to 1945 — a rapid-fire visual timeline of the most critical moments.",
    subject: "History",
    thumbnailUrl: "/assets/generated/thumb-history.dim_400x225.jpg",
    videoUrl: "https://www.youtube.com/embed/fo2Rb9h788s",
    viewCount: 42300,
    likeCount: 3789,
    author: "Dr. Marcus Webb",
    authorAvatar: "MW",
    duration: "1:55",
  },
  {
    id: "sample-7",
    title: "Shakespeare's Hamlet: Core Themes in 60s",
    description:
      "Revenge, madness, mortality — unpack Hamlet's key themes fast for your essay.",
    subject: "English",
    thumbnailUrl: "/assets/generated/thumb-english.dim_400x225.jpg",
    videoUrl: "https://www.youtube.com/embed/9lKlMKMJSSM",
    viewCount: 19800,
    likeCount: 1567,
    author: "Ms. Clara Thompson",
    authorAvatar: "CT",
    duration: "1:05",
  },
  {
    id: "sample-8",
    title: "Cell Division: Mitosis vs Meiosis Explained",
    description:
      "Visual walkthrough of all phases — prophase to telophase — with memory tricks.",
    subject: "Biology",
    thumbnailUrl: "/assets/generated/thumb-biology.dim_400x225.jpg",
    videoUrl: "https://www.youtube.com/embed/L0k-enzoeOM",
    viewCount: 35400,
    likeCount: 2890,
    author: "Dr. Fatima Al-Rashid",
    authorAvatar: "FA",
    duration: "1:28",
  },
  {
    id: "sample-9",
    title: "Electricity & Circuits: Ohm's Law Visual Guide",
    description:
      "Voltage, current, resistance — understand the triangle formula with circuit diagrams.",
    subject: "Physics",
    thumbnailUrl: "/assets/generated/thumb-physics.dim_400x225.jpg",
    videoUrl: "https://www.youtube.com/embed/F_vLWkkNVww",
    viewCount: 28700,
    likeCount: 2234,
    author: "Mr. Raj Patel",
    authorAvatar: "RP",
    duration: "1:15",
  },
  {
    id: "sample-10",
    title: "Periodic Table Mastery: Group Patterns Simplified",
    description:
      "Remember every element group with color-coded visual mnemonics that actually work.",
    subject: "Chemistry",
    thumbnailUrl: "/assets/generated/thumb-science.dim_400x225.jpg",
    videoUrl: "https://www.youtube.com/embed/0RRVV4Diomg",
    viewCount: 22100,
    likeCount: 1789,
    author: "Dr. Priya Nair",
    authorAvatar: "PN",
    duration: "1:22",
  },
  {
    id: "sample-11",
    title: "World Geography: Continents & Capitals Fast Track",
    description:
      "All 7 continents, major capitals, and geographic features — learn in 90 seconds.",
    subject: "Geography",
    thumbnailUrl: "/assets/generated/thumb-history.dim_400x225.jpg",
    videoUrl: "https://www.youtube.com/embed/typicalworldgeo",
    viewCount: 16500,
    likeCount: 1100,
    author: "Ms. Leila Hassan",
    authorAvatar: "LH",
    duration: "1:33",
  },
  {
    id: "sample-12",
    title: "DNA Structure: Double Helix Decoded",
    description:
      "Adenine, thymine, guanine, cytosine — how they pair and why it matters for genetics.",
    subject: "Biology",
    thumbnailUrl: "/assets/generated/thumb-biology.dim_400x225.jpg",
    videoUrl: "https://www.youtube.com/embed/o_-6JXLYS-k",
    viewCount: 38900,
    likeCount: 3234,
    author: "Dr. Fatima Al-Rashid",
    authorAvatar: "FA",
    duration: "1:41",
  },
];

export function formatCount(n: number): string {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return n.toString();
}
