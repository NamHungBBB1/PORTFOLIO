import { useEffect, useRef } from 'react';
import { gsap } from '../gsap.js';
import { prefersReduced } from '../motion.js';

/* Overlay xem 1 ảnh — dùng cho QR Zalo & báo cáo Word */
export default function ImageModal({ title, meta, src, narrow, onClose }) {
  const backdropRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    window.lenis?.stop();
    if (!prefersReduced) {
      gsap.fromTo(backdropRef.current, { opacity: 0 }, { opacity: 1, duration: 0.24, ease: 'power1.out' });
      gsap.fromTo(panelRef.current, { opacity: 0, y: 20, scale: 0.98 }, { opacity: 1, y: 0, scale: 1, duration: 0.34, ease: 'power3.out' });
    } else {
      backdropRef.current.style.opacity = 1;
      panelRef.current.style.opacity = 1;
    }
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.lenis?.start();
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div className="lightbox is-open" role="dialog" aria-label={title}>
      <div className="lightbox__backdrop" ref={backdropRef} onClick={onClose}></div>
      <div className={`lightbox__panel ${narrow ? 'lightbox__panel--narrow' : ''}`} ref={panelRef}>
        <div className="lightbox__head">
          <div>
            <h3 className="lightbox__title">{title}</h3>
            {meta && <p className="lightbox__meta mono">{meta}</p>}
          </div>
          <button className="lightbox__close" aria-label="Đóng" onClick={onClose}>✕</button>
        </div>
        <div className="lightbox__body" data-lenis-prevent>
          <img src={src} alt={title} style={{ opacity: 1 }} />
        </div>
      </div>
    </div>
  );
}
