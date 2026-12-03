import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  FiActivity,
  FiBarChart2,
  FiFileText,
  FiMenu,
  FiRepeat,
  FiX,
} from "react-icons/fi";

const navItems = [
  { to: "/", label: "Overview", icon: FiActivity, end: true },
  { to: "/crypto-currencies", label: "Markets", icon: FiBarChart2 },
  { to: "/news", label: "News", icon: FiFileText },
  { to: "/exchanges", label: "Exchanges", icon: FiRepeat },
];

function RailContent({ onNavigate, closeButtonRef }) {
  return (
    <div className="on-dark flex h-full flex-col">
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-white/10 px-5">
        <Link
          to="/"
          onClick={onNavigate}
          className="flex min-w-0 items-center gap-2.5"
        >
          <img
            src="/cryptocurrency.png"
            alt=""
            width={32}
            height={32}
            className="h-8 w-8 object-contain"
          />
          <span className="min-w-0">
            <span className="block truncate text-[17px] font-semibold tracking-[-0.02em] text-paper">
              Cryptoverse
            </span>
            <span className="block font-mono text-xs uppercase tracking-[0.18em] text-rail-muted">
              Market desk
            </span>
          </span>
        </Link>

        {closeButtonRef && (
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onNavigate}
            aria-label="Close navigation"
            className="ml-2 flex h-9 w-9 shrink-0 items-center justify-center border border-white/15 text-paper/70 transition-colors hover:border-lime hover:text-lime md:hidden"
          >
            <FiX size={18} aria-hidden="true" />
          </button>
        )}
      </div>

      <nav aria-label="Primary" className="flex-1 overflow-y-auto px-3 py-5">
        <p className="px-3 pb-2 font-mono text-xs uppercase tracking-[0.2em] text-rail-dim">
          Workspace
        </p>
        <ul className="space-y-1">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `group flex items-center gap-3 px-3 py-2.5 text-sm transition-colors ${
                    isActive
                      ? "bg-white/[0.08] text-paper"
                      : "text-rail-muted hover:bg-white/[0.04] hover:text-paper"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      size={17}
                      aria-hidden="true"
                      className={isActive ? "text-lime" : "text-rail-dim"}
                    />
                    <span>{label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="ml-auto h-1.5 w-1.5 rounded-full bg-lime"
                      />
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="shrink-0 border-t border-white/10 px-4 py-4">
        <div className="flex items-center gap-2 text-xs text-rail-bright">
          <span
            aria-hidden="true"
            className="live-dot h-1.5 w-1.5 bg-lime"
          />
          Live market data
        </div>
        <p className="mt-2 text-xs leading-relaxed text-rail-muted">
          Prices from Coinranking. News from CoinMarketCap. Refreshed on
          request.
        </p>
        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-xs uppercase tracking-[0.16em] text-rail-dim">
          <span>USD</span>
          <span>24 / 7</span>
        </div>
      </div>
    </div>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const closeButtonRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 0);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-white/10 bg-forest px-4 text-paper md:hidden">
        <Link to="/" className="flex items-center gap-2.5">
          <img
            src="/cryptocurrency.png"
            alt=""
            width={30}
            height={30}
            className="h-8 w-8 object-contain"
          />
          <span className="text-[17px] font-semibold tracking-[-0.02em]">
            Cryptoverse
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open navigation"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          className="flex h-10 w-10 items-center justify-center border border-white/15 text-paper transition-colors hover:border-lime hover:text-lime"
        >
          <FiMenu size={20} aria-hidden="true" />
        </button>
      </header>

      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[248px] flex-col bg-forest text-paper md:flex">
        <RailContent />
      </aside>

      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            aria-hidden="true"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-ink/60"
          />
          <aside
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation"
            className="relative h-full w-[min(84vw,300px)] bg-forest text-paper shadow-lift"
          >
            <RailContent
              onNavigate={() => setOpen(false)}
              closeButtonRef={closeButtonRef}
            />
          </aside>
        </div>
      )}
    </>
  );
}
