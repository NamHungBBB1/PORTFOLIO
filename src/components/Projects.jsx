import { lazy, useEffect, useRef, useState } from 'react';
import { gsap, useGSAP } from '../gsap.js';
import { prefersReduced } from '../motion.js';
import { PROJECTS, LIVE, DOCS, MAIN } from '../data.js';
import ImageModal from './ImageModal.jsx';
import MainProject from './MainProject.jsx';

const KzePhone = lazy(() => import('./three/KzePhone.jsx'));
const MocoCompact = lazy(() => import('./three/MocoCompact.jsx'));
const KZE_CAPTIONS = ['Nhà mình', 'Tổng quan phụ huynh', 'Duyệt nhiệm vụ', 'Giao nhiệm vụ', 'Trang chủ của bé', 'Hồ sơ của bé', 'Mục tiêu tiết kiệm', 'Nhà mình (bé)'];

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

  /* Parallax nhẹ theo tiến độ cuộn */
  useGSAP(() => {
    if (prefersReduced) return;
    gsap.fromTo('.browser', { y: 34 }, {
      y: -12, ease: 'none',
      scrollTrigger: { trigger: frameRef.current, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  }, { scope: frameRef });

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
            <span className="browser__url"><b>●</b> {live.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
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
          <span className="section__index">002</span>
          <h2 className="section__title">Dự án</h2>
          <span className="section__note mono">02 chính · 02 live · 07 thiết kế · 03 báo cáo</span>
        </div>
      </div>

      <MainProject project={MAIN[0]} index={0} Stage={KzePhone} captions={KZE_CAPTIONS} />
      <MainProject project={MAIN[1]} index={1} Stage={MocoCompact} />

      <div className="container projects__rest">

        <p className="projects__sub mono" data-reveal>
          ĐỒ ÁN / BTL ĐÃ SUPPORT — MLN · 02 WEBSITE ĐANG CHẠY THẬT
        </p>
        <Featured />
        <LiveCard />

        <p className="projects__sub mono" data-reveal>
          THIẾT KẾ GIAO DIỆN WEB · MỖI BỘ 4 TRANG · BẤM ĐỂ XEM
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
          BÁO CÁO PHÂN TÍCH DỮ LIỆU · BẤM ĐỂ XEM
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
