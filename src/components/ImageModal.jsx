import { useEffect, useRef } from 'react';
import { animate } from 'animejs';
import { prefersReduced } from '../motion.js';

/* Overlay xem 1 ảnh — dùng cho QR Zalo & báo cáo Word */
export default function ImageModal({ title, meta, src, narrow, onClose }) {
  const backdropRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    window.lenis?.stop();
    if (!prefersReduced) {
      animate(backdropRef.current, { opacity: [0, 1], duration: 240, ease: 'outQuad' });
      animate(panelRef.current, {
        opacity: [0, 1], translateY: [20, 0], scale: [0.98, 1],
        duration: 340, ease: 'outQuart',
      });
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
