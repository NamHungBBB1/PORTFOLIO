import { useRef, useState } from 'react';
import ImageModal from './ImageModal.jsx';

const EMAIL = 'vunamhung1998@gmail.com';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const timerRef = useRef(null);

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
    <section className="section contact" id="lien-he">
      <div className="container">
        <div className="section__head">
          <span className="section__index">004</span>
          <h2 className="section__title">Liên hệ</h2>
          <span className="section__note mono">phản hồi trong 24h</span>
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
            <span>React · Three.js · anime.js v4 · Lenis · cmdk · shiki — không dùng template</span>
            <span>Xây cùng Claude Code ✦</span>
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
