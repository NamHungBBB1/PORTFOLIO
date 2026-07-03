import { useEffect, useRef, useState } from 'react';
import { animate } from 'animejs';
import { prefersReduced } from '../motion.js';
import { PROJECTS, PAGE_LABELS } from '../data.js';

export default function Lightbox({ index, onClose }) {
  const [current, setCurrent] = useState(null); // giữ project trong lúc animation đóng
  const [page, setPage] = useState(1);
  const backdropRef = useRef(null);
  const panelRef = useRef(null);
  const bodyRef = useRef(null);
  const imgRef = useRef(null);
  const closingRef = useRef(false);

  const open = index !== null;

  /* Mở */
  useEffect(() => {
    if (!open) return;
    closingRef.current = false;
    setCurrent(index);
    setPage(1);
    document.body.style.overflow = 'hidden';
    window.lenis?.stop();
    if (!prefersReduced) {
      animate(backdropRef.current, { opacity: [0, 1], duration: 260, ease: 'outQuad' });
      animate(panelRef.current, {
        opacity: [0, 1], translateY: [24, 0], scale: [0.98, 1],
        duration: 380, ease: 'outQuart',
      });
    } else {
      backdropRef.current.style.opacity = 1;
      panelRef.current.style.opacity = 1;
      panelRef.current.style.transform = 'none';
    }
    const onKey = (e) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, index]);

  const close = () => {
    if (closingRef.current) return;
    closingRef.current = true;
    const done = () => {
      document.body.style.overflow = '';
      window.lenis?.start();
      setCurrent(null);
      onClose();
    };
    if (!prefersReduced && panelRef.current) {
      animate(panelRef.current, {
        opacity: 0, translateY: 16, scale: 0.985, duration: 210, ease: 'inQuad',
      });
      animate(backdropRef.current, {
        opacity: 0, duration: 230, delay: 40, ease: 'linear', onComplete: done,
      });
    } else done();
  };

  const swapPage = (n) => {
    if (n === page) return;
    const apply = () => {
      setPage(n);
      if (bodyRef.current) bodyRef.current.scrollTop = 0;
    };
    if (!prefersReduced && imgRef.current) {
      animate(imgRef.current, { opacity: 0, duration: 150, ease: 'inQuad', onComplete: apply });
    } else apply();
  };

  const p = current !== null ? PROJECTS[current] : null;
  if (!open && current === null) return null;

  return (
    <div className="lightbox is-open" role="dialog" aria-label="Xem chi tiết dự án">
      <div className="lightbox__backdrop" ref={backdropRef} onClick={close}></div>
      <div className="lightbox__panel" ref={panelRef}>
        <div className="lightbox__head">
          <div>
            <h3 className="lightbox__title">{p?.title}</h3>
            <p className="lightbox__meta mono">
              {p ? `${p.tag} · ${p.style} — ${p.desc}` : ''}
            </p>
          </div>
          <button className="lightbox__close" aria-label="Đóng" onClick={close}>✕</button>
        </div>
        <div className="lightbox__tabs">
          {PAGE_LABELS.map((label, i) => (
            <button
              key={label}
              className={`lightbox__tab ${page === i + 1 ? 'is-active' : ''}`}
              onClick={() => swapPage(i + 1)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="lightbox__body" ref={bodyRef} data-lenis-prevent>
          {p && (
            <img
              ref={imgRef}
              src={`assets/projects/${p.slug}/p${page}.webp`}
              alt={`${p.title} — ${PAGE_LABELS[page - 1]}`}
              onLoad={() => {
                if (!prefersReduced && imgRef.current) {
                  animate(imgRef.current, { opacity: [0, 1], duration: 260, ease: 'outQuad' });
                }
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
