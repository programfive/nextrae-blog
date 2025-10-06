"use client";

import { CloseIcon, Logo } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { nav } from "@/routes";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

function useScrollY(threshold = 16) {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

export default function Header() {
  const [open, setOpen] = React.useState(false);
  const pathname = usePathname();
  const scrolled = useScrollY(10);
  const [hovered, setHovered] = React.useState<string | null>(null);
  const activeKey = React.useMemo(
    () => nav.find((n) => n.href === pathname)?.href ?? pathname,
    [pathname]
  );
  const currentKey = hovered ?? activeKey;

  React.useEffect(() => {
    // close on route change
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 w-full">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className={cn(
          "w-full py-3 bg-dark-08 backdrop-blur supports-[backdrop-filter]:bg-dark-10",
          scrolled
            ? "shadow-[0_1px_0_0_rgba(255,255,255,0.06)]"
            : "border-b border-dark-20"
        )}
      >
        <div className="mx-auto flex h-full w-full max-w-6xl items-center justify-between px-4 sm:px-6">
          {/* Logo */}
          <Link
            href="/"
            className="group inline-flex items-center gap-2"
            aria-label="Nextrae Home"
          >
            <Logo
              width={179}
              height={51}
              className="text-white transition-colors group-hover:text-yellow-55"
            />
          </Link>

          <nav className="hidden  md:flex items-center gap-2 text-[15px]">
            {nav.map((item) => {
              const isCurrent = currentKey === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative rounded-lg px-3 py-1.5 transition-colors",
                    isCurrent ? "text-white" : "text-grey-60 hover:text-white"
                  )}
                  onMouseEnter={() => setHovered(item.href)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(item.href)}
                  onBlur={() => setHovered(null)}
                >
                  {/* Animated pill background */}
                  <AnimatePresence>
                    {isCurrent && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-lg bg-dark-08 ring-1 ring-white/10"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{
                          type: "spring",
                          stiffness: 500,
                          damping: 40,
                          mass: 0.4,
                        }}
                      />
                    )}
                  </AnimatePresence>
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Button asChild size="sm" className="hidden md:inline-flex">
              <Link href="/subscribe">contact us</Link>
            </Button>
            <button
              aria-label="Open menu"
              onClick={() => setOpen((v) => !v)}
              className="md:hidden"
            >
              <CloseIcon size={35} />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className={cn("md:hidden  p-4")}
          >
            <div className="mx-auto bg-dark-08 rounded-[12px] grid w-full max-w-6xl gap-1 px-4 py-3">
              {nav.map((item) => {
                const isCurrent = currentKey === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "rounded px-2 py-2 transition-colors ",
                      isCurrent
                        ? "text-white"
                        : "text-grey-60 hover:text-white",
                      "hover:bg-white/5"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}

              {/* Mobile-only CTA button */}
              <div className="px-2 pt-1">
                <Button asChild size="sm" className="w-full">
                  <Link href="/subscribe">contact us</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
