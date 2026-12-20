"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

import { Button } from "@/components/ui";
import { Container } from "@/components/ui/Container";
import { PRIMARY_NAV, UTILITY_BAR } from "@/config/site";
import { SearchBox } from "@/features/catalog/components/SearchBox";
import { CartButton } from "@/features/cart/components/CartButton";
import { cn } from "@/lib/cn";
import { Logo } from "./Logo";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Subtle elevation once the user scrolls past the hero's top edge.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Prevent background scroll while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50">
      {/* Utility bar */}
      <div className="hidden border-b border-line bg-white text-ink-soft lg:block">
        <Container>
          <div className="flex h-10 items-center justify-between text-xs">
            <p>{UTILITY_BAR.message}</p>
            <ul className="flex items-center gap-6">
              {UTILITY_BAR.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-primary-700"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </div>

      {/* Main bar */}
      <div
        className={cn(
          "border-b bg-white/90 backdrop-blur-md transition-shadow duration-300",
          scrolled ? "border-line shadow-sm" : "border-line/70",
        )}
      >
        <Container>
          <div className="flex h-18 items-center gap-4">
            <Logo className="shrink-0" priority />

            <nav
              aria-label="Navigazione principale"
              className="hidden lg:block"
            >
              <ul className="flex items-center gap-1">
                {PRIMARY_NAV.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="relative rounded-md px-3.5 py-2 text-sm font-medium text-ink-soft transition-colors hover:text-primary-700 after:absolute after:inset-x-3.5 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-primary-600 after:transition-transform after:duration-200 after:ease-[var(--ease-out-soft)] hover:after:scale-x-100"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="ml-auto hidden max-w-xs flex-1 md:block">
              <SearchBox />
            </div>

            <div className="ml-auto flex items-center gap-1 md:ml-2">
              <CartButton />

              <Button
                href="#"
                variant="primary"
                size="md"
                className="ml-1 hidden md:inline-flex"
              >
                Accedi
              </Button>

              <button
                type="button"
                onClick={() => setMobileOpen((open) => !open)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                aria-label={mobileOpen ? "Chiudi il menu" : "Apri il menu"}
                className="grid size-11 place-items-center rounded-md text-ink transition-colors hover:bg-surface-muted md:hidden"
              >
                {mobileOpen ? (
                  <X className="size-6" aria-hidden />
                ) : (
                  <Menu className="size-6" aria-hidden />
                )}
              </button>
            </div>
          </div>
        </Container>
      </div>

      {/* Mobile drawer */}
      {mobileOpen ? (
        <div
          id="mobile-menu"
          className="border-b border-line bg-white md:hidden"
        >
          <Container className="flex flex-col gap-5 py-6">
            <SearchBox />
            <nav aria-label="Navigazione principale (mobile)">
              <ul className="flex flex-col">
                {PRIMARY_NAV.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-md px-3 py-3 text-base font-medium text-ink transition-colors hover:bg-surface-muted hover:text-primary-700"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <Button href="#" variant="primary" size="lg">
              Accedi
            </Button>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
