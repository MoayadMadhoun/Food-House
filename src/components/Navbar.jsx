import { useState } from "react";
import { useTheme } from "../context/ThemeContext.jsx";
import logoIcon from "../assets/logo_icon.png"; 

function SunIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MoonIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M21 14.5A8.5 8.5 0 0 1 9.5 3a7 7 0 1 0 11.5 11.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MenuIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4 6h16M4 12h16M4 18h16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function XIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M6 6l12 12M18 6 6 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);

  const linkClass =
    "hover:text-slate-900 dark:hover:text-white transition-colors";

  const closeMobile = () => setOpen(false);

  return (
    <header className="mx-auto w-full max-w-6xl px-4 pt-6">
      <nav className="flex items-center justify-between">
        <div className="flex items-center gap-0">
          <img  className="inline-block h-10 w-10" src={logoIcon} alt="" />
          <span className="text-sm font-semibold tracking-wide">Foodhouse</span>
        </div>

        {/* Desktop links */}
        <ul className="hidden items-center gap-6 text-sm text-slate-600 dark:text-slate-300 md:flex">
          <li><a href="#about" className={linkClass}>About</a></li>
          <li><a href="#menu" className={linkClass}>Menu</a></li>
          <li><a href="#gallery" className={linkClass}>Gallery</a></li>
          <li><a href="#contact" className={linkClass}>Contact</a></li>
        </ul>

        <div className="flex items-center gap-2">
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className="rounded-full border border-slate-200 bg-white p-2 shadow-sm
                       hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <SunIcon className="h-5 w-5 text-slate-100" />
            ) : (
              <MoonIcon className="h-5 w-5 text-slate-800" />
            )}
          </button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden rounded-full border border-slate-200 bg-white p-2 shadow-sm
                       hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800"
            aria-label="Toggle menu"
          >
            {open ? (
              <XIcon className="h-5 w-5 text-slate-800 dark:text-slate-100" />
            ) : (
              <MenuIcon className="h-5 w-5 text-slate-800 dark:text-slate-100" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden mt-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm
                        dark:border-slate-800 dark:bg-slate-900">
          <ul className="flex flex-col gap-3 text-sm text-slate-700 dark:text-slate-200">
            <li><a onClick={closeMobile} href="#about" className={linkClass}>About</a></li>
            <li><a onClick={closeMobile} href="#menu" className={linkClass}>Menu</a></li>
            <li><a onClick={closeMobile} href="#gallery" className={linkClass}>Gallery</a></li>
            <li><a onClick={closeMobile} href="#contact" className={linkClass}>Contact</a></li>
          </ul>
        </div>
      )}
    </header>
  );
}
