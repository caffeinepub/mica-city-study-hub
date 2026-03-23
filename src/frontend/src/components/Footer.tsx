import { SiDiscord, SiInstagram, SiX, SiYoutube } from "react-icons/si";

export default function Footer() {
  const year = new Date().getFullYear();
  const utm = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`;

  const links = [
    { label: "About", href: "/about" },
    { label: "Terms", href: "/terms" },
    { label: "Privacy", href: "/privacy" },
    { label: "Support", href: "/support" },
    { label: "Blog", href: "/blog" },
  ];
  const socials = [
    { Icon: SiYoutube, href: "https://youtube.com", label: "YouTube" },
    { Icon: SiInstagram, href: "https://instagram.com", label: "Instagram" },
    { Icon: SiX, href: "https://x.com", label: "X" },
    { Icon: SiDiscord, href: "https://discord.com", label: "Discord" },
  ];

  return (
    <footer className="border-t border-white/[0.06] mt-16 py-8 px-4 md:px-6">
      <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 flex-wrap justify-center">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {socials.map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-primary/20 flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
            >
              <Icon className="w-3.5 h-3.5" />
            </a>
          ))}
        </div>
      </div>

      <div className="max-w-screen-2xl mx-auto mt-4 text-center text-[11px] text-muted-foreground/60">
        © {year} Mica City Study Hub. Built with ❤️ using{" "}
        <a
          href={utm}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-primary transition-colors"
        >
          caffeine.ai
        </a>
      </div>
    </footer>
  );
}
