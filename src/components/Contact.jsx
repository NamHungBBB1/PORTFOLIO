import { Suspense, lazy, useRef, useState } from 'react';
import { gsap, useGSAP } from '../gsap.js';
import { prefersReduced } from '../motion.js';

import ImageModal from './ImageModal.jsx';

const ClawdVoxel = lazy(() => import('./three/ClawdVoxel.jsx'));

const EMAIL = 'vunamhung1998@gmail.com';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const timerRef = useRef(null);
  const rootRef = useRef(null);
  const clawd = useRef({ assemble: prefersReduced ? 1 : 0, scroll: 0 });

  // Clawd ráp lại khi khách cuộn tới cuối trang
  useGSAP(() => {
    if (prefersReduced) return;
    gsap.to(clawd.current, {
      assemble: 1, duration: 2, ease: 'expo.inOut',
      scrollTrigger: { trigger: rootRef.current, start: 'top 70%', toggleActions: 'play none none reverse' },
    });
  }, { scope: rootRef });

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = 'mailto:' + EMAIL;
    }
  };

  return (
    <section className="section contact" id="lien-he" ref={rootRef}>
      <div className="container">
        <div className="section__head">
          <span className="section__index">003</span>
          <h2 className="section__title">Liên hệ</h2>
          <span className="section__note mono">phản hồi trong 24h</span>
        </div>
        <div className="contact__clawd" aria-hidden="true">
          <Suspense fallback={null}>
            <ClawdVoxel progress={clawd} wave />
          </Suspense>
        </div>
        <h3 className="contact__title">
          <span data-scramble>Có ý tưởng?</span>{' '}
          <em data-scramble>Cùng biến nó thành sản phẩm chạy thật.</em>
        </h3>
        <div className="contact__row" data-reveal>
          <button className={`copybtn ${copied ? 'is-copied' : ''}`} onClick={copy}>
            {EMAIL}
            <span className="copybtn__status mono">{copied ? 'đã copy ✓' : 'bấm để copy'}</span>
          </button>
          <button className="copybtn" onClick={() => setQrOpen(true)}>
            Zalo
            <span className="copybtn__status mono">bấm hiện QR</span>
          </button>
        </div>
      </div>
      <div className="container" style={{ marginTop: '70px' }}>
        <footer className="footer">
          <div className="footer__inner">
            <span>© 2026 Vũ Nam Hưng</span>
            <span>Tự dựng từng chi tiết, không dùng template</span>
            <span>Làm cùng AI ✦</span>
          </div>
        </footer>
      </div>
      {qrOpen && (
        <ImageModal
          title="Zalo — Nam Hưng"
          meta="quét bằng Zalo để kết bạn"
          src="assets/zalo-qr.webp"
          narrow
          onClose={() => setQrOpen(false)}
        />
      )}
    </section>
  );
}
