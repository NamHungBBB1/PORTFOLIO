# Portfolio — Vũ Nam Hưng

Portfolio "Design Engineer Craft": monochrome, keyboard-first, terminal vibe, 3D chứa sản phẩm thật.
**React 19 + Vite + Three.js (r3f) + anime.js v4 + Lenis + cmdk + shiki.**

## Chạy dự án

```
npm install     # lần đầu
npm run dev     # dev server (hot reload)
npm run build   # build production vào dist/
npm run preview # xem thử bản build
```

## Điểm nhấn kỹ thuật

- **⌘K / Ctrl+K** — command palette (cmdk, thư viện của Vercel): điều hướng, mở dự án, copy email
- **Hero 3D chứa sản phẩm thật** — vòng xoay các screenshot dự án (react-three-fiber + drei Image), nghiêng theo chuột, lazy-load chunk riêng
- **anime.js v4 (2025)** — toàn bộ reveal kiểu terminal: tiêu đề scramble-decode có caret ▌, ghi chú gõ chữ như stdin, item bật lên như stdout (steps), project card wipe + nháy CRT
- **Lenis** — smooth scroll (vòng rAF riêng)
- **shiki** — block code trong Giới thiệu highlight bằng engine của VS Code (fine-grained: chỉ nạp theme vesper + grammar JS)
- **Status bar kiểu VS Code** — nhánh git, giờ Hà Nội live, % cuộn trang
- Preloader boot-log, dot-grid nền, hairline borders, tabular numbers

## Sửa nội dung

| Muốn sửa | Ở đâu |
|---|---|
| Email | `src/components/Contact.jsx` + `CommandPalette.jsx` (hằng `EMAIL`) |
| Social links | `src/components/Contact.jsx` |
| Dự án, kỹ năng | `src/data.js` |
| Màu, font | `src/style.css` — block `:root` |
| Code block giới thiệu | `src/components/CodeBlock.jsx` (hằng `CODE`) |
| Ảnh trong vòng 3D | `src/data.js` (mảng `GALLERY_3D`) |
| Website live | `src/data.js` (mảng `LIVE`) |
| Ảnh dự án | `public/assets/projects/<slug>/` |

## Deploy lên Vercel

Kéo thả thư mục vào vercel.com/new hoặc `npx vercel --prod`.
Vercel tự nhận Vite: build `npm run build`, output `dist/`.
