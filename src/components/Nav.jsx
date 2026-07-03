import { useEffect, useState } from 'react';

const LINKS = [
  { href: '#gioi-thieu', label: 'Giới thiệu' },
  { href: '#ky-nang', label: 'Kỹ năng' },
  { href: '#du-an', label: 'Dự án' },
  { href: '#lien-he', label: 'Liên hệ' },
];

export default function Nav({ onOpenPalette }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive('#' + e.target.id)),
      { rootMargin: '-35% 0px -55% 0px' }
    );
    LINKS.forEach(({ href }) => {
      const el = document.getElementById(href.slice(1));
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav__inner">
        <a href="#top" className="nav__logo">vunamhung<span>_</span></a>
        <span className="nav__status"><i></i>SẴN SÀNG NHẬN DỰ ÁN</span>
        <nav className={`nav__links ${open ? 'is-open' : ''}`}>
          {LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className={active === href ? 'is-active' : ''}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <button className="nav__kbd" onClick={onOpenPalette} aria-label="Mở bảng lệnh">
          <span className="nav__kbd-text">Điều hướng</span>
          <kbd>⌘</kbd><kbd>K</kbd>
        </button>
        <button
          className={`nav__burger ${open ? 'is-open' : ''}`}
          aria-label="Mở menu"
          onClick={() => setOpen(!open)}
        >
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}
