"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#about", label: "Hakkımda" },
  { href: "#skills", label: "Yetenekler" },
  { href: "#experience", label: "Deneyim" },
  { href: "#education", label: "Eğitim" },
  { href: "#contact", label: "İletişim" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = document.querySelectorAll("section[id]");
      let current = "";
      sections.forEach((section) => {
        const el = section as HTMLElement;
        if (window.scrollY >= el.offsetTop - 100) {
          current = el.id;
        }
      });
      setActiveSection(current);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
    document.body.style.overflow = "";
  };

  const toggleMenu = () => {
    setMenuOpen((v) => !v);
    document.body.style.overflow = menuOpen ? "" : "hidden";
  };

  return (
    <nav
      className={`fixed top-0 right-0 left-0 z-[1000] transition-all duration-300 ${
        scrolled
          ? "border-b border-border bg-bg-primary/85 py-3 backdrop-blur-xl"
          : "bg-transparent py-4"
      }`}
    >
      <div className="mx-auto flex max-w-[1100px] items-center justify-between px-6">
        <a
          href="#hero"
          className="text-2xl font-extrabold tracking-tight text-text-primary"
        >
          CK<span className="text-accent">.</span>
        </a>

        <ul className="hidden gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`relative text-sm font-medium transition-colors duration-300 after:absolute after:bottom-[-4px] after:left-0 after:h-0.5 after:w-0 after:bg-accent after:transition-all after:duration-300 hover:text-accent-light hover:after:w-full ${
                  activeSection === link.href.slice(1)
                    ? "text-accent-light"
                    : "text-text-secondary"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          onClick={toggleMenu}
          className="flex flex-col gap-[5px] border-none bg-transparent p-1 md:hidden"
          aria-label="Menu"
        >
          <span
            className={`h-0.5 w-6 rounded-sm bg-text-primary transition-transform duration-300 ${
              menuOpen ? "translate-x-[5px] translate-y-[5px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 rounded-sm bg-text-primary transition-opacity duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 rounded-sm bg-text-primary transition-transform duration-300 ${
              menuOpen
                ? "translate-x-[5px] -translate-y-[5px] -rotate-45"
                : ""
            }`}
          />
        </button>
      </div>

      {menuOpen && (
        <div className="fixed inset-0 z-[999] flex flex-col items-center justify-center gap-8 bg-bg-primary/[0.98]">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="text-xl font-medium text-text-secondary transition-colors hover:text-accent-light"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
