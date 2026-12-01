import { useEffect, useRef, useState } from 'react';
import { prefersReduced } from '../motion.js';
import { MAIN, LIVE, PROJECTS, DOCS } from '../data.js';

const LINES = [
  ['> khởi tạo giao diện', 'ok'],
  [`> nạp dự án (${String(MAIN.length + LIVE.length + PROJECTS.length + DOCS.length).padStart(2, '0')})`, 'ok'],
  ['> xin chào._', ''],
];

export default function Preloader({ onDone }) {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    const timers = [];
    if (prefersReduced || sessionStorage.getItem('seen')) {
      setDone(true);
      onDoneRef.current(0.1);
      timers.push(setTimeout(() => setGone(true), 750));
    } else {
      sessionStorage.setItem('seen', '1');
      LINES.forEach((_, i) => {
        timers.push(setTimeout(() => setStep(i + 1), 260 * (i + 1)));
      });
      timers.push(
        setTimeout(() => {
          setDone(true);
          onDoneRef.current(0.3);
          timers.push(setTimeout(() => setGone(true), 750));
        }, 260 * LINES.length + 420)
      );
    }
    return () => timers.forEach(clearTimeout);
  }, []);

  if (gone) return null;
  return (
    <div className={`boot ${done ? 'done' : ''}`} aria-hidden="true">
      <div className="boot__log">
        {LINES.map(([text, status], i) => (
          <div key={i} className={step > i ? 'on' : ''}>
            {text} {status && <span className="ok">{status}</span>}
            {i === LINES.length - 1 && step > i && <span className="boot__caret"></span>}
          </div>
        ))}
      </div>
    </div>
  );
}
