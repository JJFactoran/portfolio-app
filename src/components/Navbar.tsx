import { useState } from "react";

const NavbarComponent = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    "About",
    "Skills / Tech Stack",
    "Experience",
    "Projects",
    "Links",
  ];

  return (
    <nav className="bg-gray-900 text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5">
        {/* Brand / logo */}
        <div className="flex items-baseline gap-2 text-xl font-bold text-primary">
          <span>jepoy</span>
          <span className="text-white">.io</span>
        </div>

        {/* Mobile burger button */}
        <button
          type="button"
          className="md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? (
            <span className="text-xl leading-none">×</span>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="h-6 w-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            </svg>
          )}
        </button>

        {/* Desktop menu links */}
        <div className="hidden md:flex flex-1 items-center justify-between gap-6 font-bold">
          <div className="flex flex-1 items-center justify-center gap-8">
            {links.map((link) => (
              <button
                key={link}
                className="transition hover:text-primary-hover"
                type="button"
              >
                {link}
              </button>
            ))}
          </div>

          <button className="rounded-full bg-primary px-6 py-2 text-sm font-bold hover:bg-primary-hover">
            Contact me
          </button>
        </div>
      </div>

      {/* Mobile burger menu */}
      <div
        className={`${menuOpen ? "block" : "hidden"} border-t border-gray-800 px-6 pb-6 md:hidden`}
      >
        <div className="flex flex-col gap-4 pt-4 font-bold">
          {links.map((link) => (
            <button
              key={link}
              className="text-left transition hover:text-primary-hover"
              type="button"
            >
              {link}
            </button>
          ))}

          <button className="rounded-full bg-primary px-4 py-2 text-sm font-bold hover:bg-primary-hover">
            Contact me
          </button>
        </div>
      </div>
    </nav>
  );
};

export default NavbarComponent;
