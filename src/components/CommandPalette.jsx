import { Command } from 'cmdk';
import { PROJECTS, LIVE } from '../data.js';
import { scrollToSection } from '../lenis.js';

const EMAIL = 'vunamhung1998@gmail.com';

const NAV = [
  { id: '#gioi-thieu', label: 'Giới thiệu' },
  { id: '#ky-nang', label: 'Kỹ năng' },
  { id: '#du-an', label: 'Dự án' },
  { id: '#lien-he', label: 'Liên hệ' },
];

export default function CommandPalette({ open, onClose, onOpenProject }) {
  if (!open) return null;

  const run = (fn) => { fn(); onClose(); };

  return (
    <>
      <div className="cmdk-overlay" onClick={onClose}></div>
      <div className="cmdk-panel">
        <Command label="Bảng lệnh điều hướng">
          <Command.Input autoFocus placeholder="Gõ để tìm — dự án, section, liên hệ…" />
          <Command.List>
            <Command.Empty>Không tìm thấy — thử từ khóa khác.</Command.Empty>

            <Command.Group heading="Điều hướng">
              {NAV.map((n) => (
                <Command.Item key={n.id} onSelect={() => run(() => scrollToSection(n.id))}>
                  <span className="cmdk-icon">→</span>
                  {n.label}
                  <span className="cmdk-hint">section</span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="Dự án">
              {LIVE.map((l) => (
                <Command.Item
                  key={l.slug}
                  keywords={[l.slug, 'live', 'website', l.tag]}
                  onSelect={() => run(() => window.open(l.url, '_blank', 'noopener'))}
                >
                  <span className="cmdk-icon">◉</span>
                  {l.title} — website live
                  <span className="cmdk-hint">mở tab ↗</span>
                </Command.Item>
              ))}
              {PROJECTS.map((p, i) => (
                <Command.Item
                  key={p.slug}
                  keywords={[p.slug, p.tag]}
                  onSelect={() => run(() => onOpenProject(i))}
                >
                  <span className="cmdk-icon">{String(i + 1).padStart(2, '0')}</span>
                  {p.title}
                  <span className="cmdk-hint">{p.style}</span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="Liên hệ">
              <Command.Item
                keywords={['email', 'mail', 'copy']}
                onSelect={() => run(() => navigator.clipboard?.writeText(EMAIL))}
              >
                <span className="cmdk-icon">@</span>
                Sao chép email
                <span className="cmdk-hint">{EMAIL}</span>
              </Command.Item>
              <Command.Item onSelect={() => run(() => scrollToSection('#lien-he'))}>
                <span className="cmdk-icon">✉</span>
                Gửi lời chào
                <span className="cmdk-hint">liên hệ</span>
              </Command.Item>
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </>
  );
}
