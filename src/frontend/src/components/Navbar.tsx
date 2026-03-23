import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link, useRouterState } from "@tanstack/react-router";
import { Bell, BookOpen, Menu, Search, Upload, X } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useIsAdmin } from "../hooks/useQueries";
import UploadModal from "./UploadModal";

interface NavbarProps {
  onSearch?: (query: string) => void;
}

export default function Navbar({ onSearch }: NavbarProps) {
  const { identity, login, clear, isLoggingIn } = useInternetIdentity();
  const { data: isAdmin } = useIsAdmin();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showUpload, setShowUpload] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  const principal = identity?.getPrincipal().toString();
  const shortPrincipal = principal ? `${principal.slice(0, 5)}...` : null;

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "Subjects", to: "/subjects" },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="sticky top-0 z-50 border-b border-white/[0.06]"
        style={{
          background: "oklch(0.07 0.01 264 / 0.95)",
          backdropFilter: "blur(20px)",
        }}
      >
        <div className="max-w-screen-2xl mx-auto px-4 md:px-6 h-16 flex items-center gap-4">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 shrink-0"
            data-ocid="nav.link"
          >
            <div className="w-9 h-9 rounded-xl overflow-hidden flex items-center justify-center glow-purple">
              <img
                src="/assets/generated/mica-city-logo-transparent.dim_120x120.png"
                alt="Mica City"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hidden sm:block">
              <div className="text-sm font-bold text-foreground font-display leading-tight">
                Mica City
              </div>
              <div className="text-[10px] text-muted-foreground leading-tight tracking-widest uppercase">
                Study Hub
              </div>
            </div>
          </Link>

          {/* Nav links desktop */}
          <nav className="hidden md:flex items-center gap-1 ml-4">
            {navLinks.map((link) => {
              const isActive = currentPath === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors rounded-lg ${
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-white/[0.06]"
                  }`}
                  data-ocid="nav.link"
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-primary"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Search */}
          <div className="flex-1 max-w-xs ml-2 hidden md:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Find study videos…"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  onSearch?.(e.target.value);
                }}
                className="pl-9 bg-white/[0.06] border-white/[0.08] text-sm rounded-full h-9"
                data-ocid="nav.search_input"
              />
            </div>
          </div>

          <div className="ml-auto flex items-center gap-2">
            {isAdmin && (
              <Button
                size="sm"
                className="hidden md:flex items-center gap-1.5 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-4 h-9"
                onClick={() => setShowUpload(true)}
                data-ocid="nav.upload_button"
              >
                <Upload className="w-3.5 h-3.5" />
                Upload
              </Button>
            )}

            <Button
              variant="ghost"
              size="icon"
              className="relative h-9 w-9 text-muted-foreground hover:text-foreground"
              data-ocid="nav.button"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-primary" />
            </Button>

            {identity ? (
              <button
                type="button"
                onClick={clear}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-white/[0.06] transition-colors"
                data-ocid="nav.button"
              >
                <Avatar className="w-7 h-7">
                  <AvatarFallback className="text-xs bg-primary/20 text-primary">
                    {shortPrincipal?.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <span className="hidden sm:block text-xs text-muted-foreground">
                  {shortPrincipal}
                </span>
              </button>
            ) : (
              <Button
                size="sm"
                variant="outline"
                className="h-9 rounded-full border-primary/40 text-primary hover:bg-primary/10 px-4 text-sm"
                onClick={login}
                disabled={isLoggingIn}
                data-ocid="nav.button"
              >
                {isLoggingIn ? "Connecting…" : "Login"}
              </Button>
            )}

            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="md:hidden h-9 w-9"
              onClick={() => setMobileOpen(!mobileOpen)}
              data-ocid="nav.button"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden border-t border-white/[0.06] px-4 py-4 flex flex-col gap-3"
            style={{ background: "oklch(0.07 0.01 264 / 0.98)" }}
          >
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Find study videos…"
                className="pl-9 bg-white/[0.06] border-white/[0.08] rounded-full h-9"
                data-ocid="nav.search_input"
              />
            </div>
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-white/[0.06] transition-colors"
                onClick={() => setMobileOpen(false)}
                data-ocid="nav.link"
              >
                <BookOpen className="w-4 h-4" />
                {link.label}
              </Link>
            ))}
            {isAdmin && (
              <Button
                size="sm"
                className="flex items-center gap-1.5 bg-primary/20 hover:bg-primary/30 text-primary rounded-lg"
                onClick={() => {
                  setShowUpload(true);
                  setMobileOpen(false);
                }}
                data-ocid="nav.upload_button"
              >
                <Upload className="w-3.5 h-3.5" />
                Upload Video
              </Button>
            )}
          </motion.div>
        )}
      </motion.header>

      <UploadModal open={showUpload} onClose={() => setShowUpload(false)} />
    </>
  );
}
