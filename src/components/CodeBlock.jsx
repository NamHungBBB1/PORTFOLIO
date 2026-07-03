import { useEffect, useState } from 'react';

const CODE = `// vunamhung.config.js
const hung = {
  vaiTro: 'Web Designer & Developer',
  thietKe: ['Photoshop', 'Figma', 'UI/UX'],
  build: ['React', 'GSAP', 'Lenis', 'Three.js'],
  nguyenTac: 'đẹp × dùng được × chạy thật',
  hienTai: 'sẵn sàng nhận dự án', // ✓
};

export default hung;`;

/* Block code highlight bằng shiki — engine của chính VS Code */
export default function CodeBlock() {
  const [html, setHtml] = useState('');

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        // fine-grained: chỉ nạp đúng 1 theme + 1 grammar, engine JS (không wasm)
        const [{ createHighlighterCore }, { createJavaScriptRegexEngine }, theme, lang] =
          await Promise.all([
            import('shiki/core'),
            import('shiki/engine/javascript'),
            import('shiki/themes/vesper.mjs'),
            import('shiki/langs/javascript.mjs'),
          ]);
        const highlighter = await createHighlighterCore({
          themes: [theme.default],
          langs: [lang.default],
          engine: createJavaScriptRegexEngine(),
        });
        const out = highlighter.codeToHtml(CODE, {
          lang: 'javascript',
          theme: 'vesper',
          transformers: [{ pre(node) { node.properties.style = 'background:transparent'; } }],
        });
        if (alive) setHtml(out);
      } catch { /* giữ fallback plain text */ }
    })();
    return () => { alive = false; };
  }, []);

  return (
    <div className="codecard" data-reveal>
      <div className="codecard__bar">
        <span className="codecard__dots"><i></i><i></i><i></i></span>
        <span className="codecard__name">vunamhung.config.js</span>
      </div>
      <div className="codecard__body">
        {html ? (
          <div dangerouslySetInnerHTML={{ __html: html }} />
        ) : (
          <pre><code>{CODE}</code></pre>
        )}
      </div>
    </div>
  );
}
