import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

const mainLinks = [
  { to: "/about", label: "About" },
  { to: "/business", label: "Business" },
  { to: "/personal", label: "Personal" },
  { to: "/devlopers", label: "Devlopers" },
];

const moreLinks = [
  { to: "/macOS", label: "macOS" },
  { to: "/windows", label: "Windows" },
  { to: "/iOS", label: "iOS" },
  { to: "/android", label: "Android" },
  { to: "/browser-extension", label: "Browser extension" },
  { to: "/linux", label: "Linux" },
  { to: "/command-line", label: "Command line" },
];

const desktopLink = ({ isActive }) =>
  `px-3 py-2 text-sm font-semibold transition-colors ${
    isActive ? "text-emerald-600" : "text-gray-700 hover:text-emerald-600"
  }`;

const mobileLink = ({ isActive }) =>
  `block rounded-md px-3 py-2 text-base font-medium ${
    isActive ? "bg-emerald-50 text-emerald-600" : "text-gray-700 hover:bg-gray-50"
  }`;

const Chevron = ({ open }) => (
  <svg
    className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
    viewBox="0 0 20 20"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
      clipRule="evenodd"
    />
  </svg>
);

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 200);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the desktop dropdown on outside click or Escape
  useEffect(() => {
    const onClick = (e) => {
      if (moreRef.current && !moreRef.current.contains(e.target)) setMoreOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setMoreOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  // Close menus after navigating
  useEffect(() => {
    setMobileOpen(false);
    setMoreOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 bg-white shadow-xs border border-slate-100 ${
        isScrolled || mobileOpen ? "bg-white shadow-md border border-gray-200" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-14 lg:px-8">
        <Link to="/" className="flex flex-row gap-1 items-center">
          <img className="h-6 w-6" src="/assets/lock.png" alt="Logo" /> 
          <p className="text-2xl font-bold text-emerald-700">FastlocK</p>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 xl:flex" aria-label="Main">
          {mainLinks.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end} className={desktopLink}>
              {label}
            </NavLink>
          ))}

          <div className="relative" ref={moreRef}>
            <button
              type="button"
              aria-expanded={moreOpen}
              aria-haspopup="true"
              onClick={() => setMoreOpen((o) => !o)}
              className={`flex items-center gap-1 px-3 py-2 text-sm font-semibold transition-colors ${
                moreOpen ? "text-emerald-600" : "text-gray-700 hover:text-emerald-600"
              }`}
            >
              Resources <Chevron open={moreOpen} />
            </button>

            {moreOpen && (
              <ul className="absolute left-0 top-full mt-2 w-60 rounded-lg bg-white py-2 shadow-lg ring-1 ring-black/5">
                {moreLinks.map(({ to, label }) => (
                  <li key={to}>
                    <NavLink
                      to={to}
                      className={({ isActive }) =>
                        `block px-4 py-2 text-sm font-semibold ${
                          isActive
                            ? "bg-emerald-50 text-emerald-600"
                            : "text-gray-700 hover:bg-gray-50 hover:text-emerald-600"
                        }`
                      }
                    >
                      {label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <NavLink to="/pricing" className={desktopLink}>
            Pricing
          </NavLink>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          className="rounded-md p-2 text-gray-700 hover:bg-gray-100 xl:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((o) => !o)}
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile panel */}
      {mobileOpen && (
        <nav
          className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-gray-100 px-4 py-3 xl:hidden"
          aria-label="Mobile"
        >
          <ul className="space-y-1">
            {mainLinks.map(({ to, label, end }) => (
              <li key={to}>
                <NavLink to={to} end={end} className={mobileLink}>
                  {label}
                </NavLink>
              </li>
            ))}

            <li>
              <button
                type="button"
                aria-expanded={moreOpen}
                onClick={() => setMoreOpen((o) => !o)}
                className="flex w-full items-center justify-between rounded-md px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50"
              >
                Resources <Chevron open={moreOpen} />
              </button>
              {moreOpen && (
                <ul className="ml-3 mt-1 space-y-1 border-l border-gray-200 pl-3">
                  {moreLinks.map(({ to, label }) => (
                    <li key={to}>
                      <NavLink to={to} className={mobileLink}>
                        {label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              )}
            </li>

            <li>
              <NavLink to="/pricing" className={mobileLink}>
                Pricing
              </NavLink>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;