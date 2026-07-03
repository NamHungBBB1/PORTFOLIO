import { useEffect, useRef, useState } from 'react';
import { animate, onScroll } from 'animejs';
import { prefersReduced } from '../motion.js';
import { PROJECTS, LIVE, DOCS } from '../data.js';
import ImageModal from './ImageModal.jsx';

function Featured() {
  const live = LIVE[0];
  const frameRef = useRef(null);
  const iframeRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [src, setSrc] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          observer.disconnect();
          setSrc(live.url);
        });
      },
      { rootMargin: '400px' }
    );
    observer.observe(iframeRef.current);
    return () => observer.disconnect();
  }, [live.url]);

  /* Parallax nhẹ theo tiến độ cuộn — anime.js v4 onScroll (sync) */
  useEffect(() => {
    if (prefersReduced) return;
    let anim;
    try {
      anim = animate(frameRef.current.querySelector('.browser'), {
        translateY: [34, -12],
        ease: 'linear',
        autoplay: onScroll({ target: frameRef.current, sync: true }),
      });
    } catch { /* bỏ qua nếu API khác kỳ vọng */ }
    return () => anim?.revert?.();
  }, []);

  return (
    <div className="featured" data-reveal>
      <div className="featured__info">
        <span className="featured__badge"><i></i>Website live — bấm thử ngay trong khung</span>
        <h3 className="featured__title">{live.title}</h3>
        <p className="featured__desc">{live.desc}</p>
        <div className="tags">
          {live.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
        </div>
        <a className="btn btn--ghost" href={live.url} target="_blank" rel="noopener noreferrer">
          Mở tab mới <span className="btn__arrow">↗</span>
        </a>
      </div>
      <div className="featured__frame" ref={frameRef}>
        <div className="browser">
          <div className="browser__bar">
            <span className="browser__dots"><i></i><i></i><i></i></span>
            <span className="browser__url"><b>●</b> mln-211.vercel.app</span>
          </div>
          <div className="browser__body">
            <div className={`browser__skeleton ${loaded ? 'is-hidden' : ''}`}>
              <img src="assets/projects/mln/thumb.webp" alt="Ảnh chụp website ĐỘC QUYỀN" loading="lazy" />
              <span>đang tải bản live…</span>
            </div>
            <iframe
              ref={iframeRef}
              title={`Website ${live.title} — bản live`}
              src={src || undefined}
              className={loaded ? 'is-loaded' : ''}
              onLoad={() => src && setLoaded(true)}
            ></iframe>
          </div>
        </div>
        <p className="featured__hint mono">↑ website thật — cuộn &amp; bấm trực tiếp</p>
      </div>
    </div>
  );
}

function LiveCard() {
  const live = LIVE[1];
  return (
    <a
      className="livecard"
      data-reveal
      href={live.url}
      target="_blank"
      rel="noopener noreferrer"
    >
      <div className="livecard__media">
        <img src={`assets/projects/${live.slug}/thumb.webp`} alt={`Website ${live.title}`} loading="lazy" />
      </div>
      <div className="livecard__info">
        <span className="featured__badge"><i></i>Website live · {live.tag}</span>
        <h3 className="livecard__title">{live.title}</h3>
        <p className="livecard__desc">{live.desc}</p>
        <div className="tags">
          {live.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
        </div>
        <span className="livecard__open mono">MỞ TAB MỚI ↗</span>
      </div>
    </a>
  );
}

export default function Projects({ onOpen }) {
  const [docIndex, setDocIndex] = useState(null);
  const doc = docIndex !== null ? DOCS[docIndex] : null;

  return (
    <section className="section projects" id="du-an">
      <div className="container">
        <div className="section__head">
          <span className="section__index">003</span>
          <h2 className="section__title">Dự án</h2>
          <span className="section__note mono">02 live · 07 thiết kế · 03 báo cáo</span>
        </div>

        <p className="projects__sub mono" data-reveal>
          ĐỒ ÁN / BTL ĐÃ SUPPORT — MLN · 02 WEBSITE ĐANG CHẠY THẬT
        </p>
        <Featured />
        <LiveCard />

        <p className="projects__sub mono" data-reveal>
          THIẾT KẾ GIAO DIỆN WEB — PHOTOSHOP · MỖI BỘ 4 TRANG · BẤM ĐỂ XEM
        </p>
        <div className="projects__grid">
          {PROJECTS.map((p, i) => (
            <article
              key={p.slug}
              className={`project-card ${p.featured ? 'project-card--wide' : ''}`}
              data-reveal
              onClick={() => onOpen(i)}
            >
              <div className="project-card__media">
                <img src={`assets/projects/${p.slug}/thumb.webp`} alt={`Thiết kế ${p.title}`} loading="lazy" />
              </div>
              <div className="project-card__body">
                <span className="project-card__idx">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="project-card__title">{p.title}</h3>
                  <p className="project-card__tag">{p.tag} · {p.style}</p>
                </div>
                <span className="project-card__open">XEM →</span>
              </div>
            </article>
          ))}
        </div>

        <p className="projects__sub mono projects__sub--gap" data-reveal>
          BÁO CÁO PHÂN TÍCH DỮ LIỆU — PYTHON + WORD · BẤM ĐỂ XEM
        </p>
        <div className="docs__grid">
          {DOCS.map((d, i) => (
            <article className="doc-card" data-reveal key={d.slug} onClick={() => setDocIndex(i)}>
              <div className="doc-card__media">
                <img src={`assets/projects/docs/${d.slug}.webp`} alt={d.title} loading="lazy" />
              </div>
              <div className="doc-card__body">
                <h3 className="doc-card__title">{d.title}</h3>
                <p className="doc-card__note">{d.note}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {doc && (
        <ImageModal
          title={doc.title}
          meta={doc.meta}
          src={`assets/projects/docs/${doc.slug}.webp`}
          onClose={() => setDocIndex(null)}
        />
      )}
    </section>
  );
}
