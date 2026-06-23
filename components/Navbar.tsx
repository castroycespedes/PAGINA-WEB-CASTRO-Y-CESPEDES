import Image from "next/image";
import { useEffect, useState } from "react";
import { navItems, whatsappUrl } from "@/data/site";

export function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`navbar ${solid ? "navbarSolid" : ""}`}>
      <a className="brand" href="#inicio" aria-label="Castro y Céspedes Development">
        <Image src="/img/logo-castro-cespedes.png" alt="Castro & Céspedes Development" width={320} height={120} priority />
      </a>

      <button className="menuButton" type="button" aria-label="Abrir menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span />
        <span />
        <span />
      </button>

      <nav className={`navLinks ${open ? "navLinksOpen" : ""}`} aria-label="Navegación principal">
        {navItems.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
            {item.label}
          </a>
        ))}
        <a className="navCta" href={whatsappUrl} target="_blank" rel="noreferrer">
          Contáctanos
        </a>
      </nav>
    </header>
  );
}
