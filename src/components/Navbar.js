import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { SITE, SERVICE_CATEGORIES } from "../data/site";

const NAV_CATEGORY_IDS = ["startup", "registrations", "gst", "income-tax", "compliance"];
const NAV_CATEGORIES = NAV_CATEGORY_IDS.map((id) => SERVICE_CATEGORIES.find((c) => c.id === id)).filter(Boolean);

export default function Navbar() {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openCat, setOpenCat] = useState("");
  const navRef = useRef(null);
  const closeTimerRef = useRef(null);

  const openCategoryMenu = (id) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenCat(id);
  };

  const scheduleCloseMenu = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setOpenCat("");
    }, 240);
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const closeAll = () => {
      setOpen(false);
      setOpenCat("");
    };
    const onKey = (e) => e.key === "Escape" && closeAll();
    const onClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenCat("");
      }
    };
    router.events.on("routeChangeStart", closeAll);
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      router.events.off("routeChangeStart", closeAll);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, [router.events]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href) => (href === "/" ? router.pathname === "/" : router.pathname.startsWith(href));

  return (
    <header className={`navbar ${scrolled || open ? "scrolled" : ""}`}>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <nav ref={navRef} className="container nav-container" aria-label="Main">
        <Link href="/" className="logo-wrapper" aria-label={`${SITE.name} — home`}>
          <Image src="/brand-mark.png" alt="" width={44} height={44} priority className="logo-mark" />
          <Image src="/brand-wordmark.png" alt={SITE.name} width={162} height={40} priority className="logo-wordmark" />
        </Link>

        <div id="primary-nav" className={`nav-links ${open ? "open" : ""}`}>
          <Link href="/" className={`nav-link ${isActive("/") ? "active" : ""}`} aria-current={isActive("/") ? "page" : undefined}>
            Home
          </Link>

          {NAV_CATEGORIES.map((cat) => {
            const isOpen = openCat === cat.id;
            const catActive = cat.items.some((item) => router.asPath === `/services/${item.slug}`);
            return (
              <div
                key={cat.id}
                className={`nav-dropdown ${isOpen ? "is-open" : ""}`}
                onMouseEnter={() => {
                  if (window.innerWidth > 1100) openCategoryMenu(cat.id);
                }}
                onMouseLeave={() => {
                  if (window.innerWidth > 1100) scheduleCloseMenu();
                }}
              >
                <button
                  type="button"
                  className={`nav-link nav-dropdown-trigger ${catActive ? "active" : ""}`}
                  aria-expanded={isOpen}
                  aria-controls={`menu-${cat.id}`}
                  onClick={() => setOpenCat((prev) => (prev === cat.id ? "" : cat.id))}
                >
                  <span>{cat.title}</span>
                  <ChevronDown size={14} className="nav-chevron" aria-hidden="true" />
                </button>

                <div
                  id={`menu-${cat.id}`}
                  className={`cat-dropdown ${isOpen ? "open" : ""}`}
                  role="region"
                  aria-label={`${cat.title} services`}
                >
                  <ul className="cat-dropdown-list">
                    {cat.items.map((item) => (
                      <li key={item.slug}>
                        <Link
                          href={`/services/${item.slug}`}
                          className={`mega-link ${router.asPath === `/services/${item.slug}` ? "active" : ""}`}
                        >
                          {item.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}

          <Link href="/about" className={`nav-link ${isActive("/about") ? "active" : ""}`} aria-current={isActive("/about") ? "page" : undefined}>
            About
          </Link>
          <Link href="/contact" className={`nav-link ${isActive("/contact") ? "active" : ""}`} aria-current={isActive("/contact") ? "page" : undefined}>
            Contact
          </Link>

          <a href={`tel:${SITE.phones[0].tel}`} className="nav-phone">
            <Phone size={16} aria-hidden="true" />
            {SITE.phones[0].display}
          </a>
          <Link href="/contact#consultation" className="nav-cta">
            Free Consultation
          </Link>
        </div>

        <button
          type="button"
          className="mobile-toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>
    </header>
  );
}
