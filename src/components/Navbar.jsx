import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, Sparkles } from "lucide-react";
import logo from "../assets/logo.png";

const links = [
  { label: "AI Landscape Design", href: "/ai-landscape-design" },
  { label: "Blog", href: "/blog" },
  { label: "About Us", href: "/about-us" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.gardenova.digisoft&hl=en";

export default function Navbar({ onHero = false }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const goTo = (href) => (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    setOpen(false);
    if (location.pathname !== href) {
      navigate(href);
    }
  };

  return (
    <header
      className={`gn-nav ${onHero ? "on-hero" : ""} ${scrolled ? "scrolled" : ""} ${open ? "menu-open" : ""}`}
    >
      <div className="container">
        <div className="nav-inner">
          <Link to="/" className="nav-logo" onClick={goTo("/")}>
            <img src={logo} alt="Gardenova" />
          </Link>

          <ul className="nav-links">
            {links.map((l) => (
              <li key={l.href}>
                <Link to={l.href} onClick={goTo(l.href)}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="nav-actions d-flex align-items-center gap-2">
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brand btn-brand-gradient d-none d-lg-inline-flex"
            >
              <Sparkles size={16} /> Download Now
            </a>
            <button
              className="nav-toggle"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle navigation"
              aria-expanded={open}
              type="button"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {open ? (
        <div className="mobile-menu d-lg-none is-open">
          <div className="container py-3 d-flex flex-column gap-1">
            {links.map((l) => (
              <Link key={l.href} to={l.href} onClick={goTo(l.href)}>
                {l.label}
              </Link>
            ))}
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="btn-brand btn-brand-gradient mt-2 justify-content-center"
            >
              <Sparkles size={16} /> Download Now
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
