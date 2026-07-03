/* ═══════════ DỮ LIỆU DỰ ÁN & KỸ NĂNG ═══════════ */

export const PAGE_LABELS = ['Trang chủ', 'Danh mục', 'Chi tiết', 'Giỏ hàng'];

/* Website đang chạy thật trên Vercel */
export const LIVE = [
  {
    slug: 'mln',
    title: 'ĐỘC QUYỀN',
    url: 'https://mln-211.vercel.app/',
    tag: 'Kinh tế chính trị Mác–Lênin',
    desc: 'Website thuyết trình tương tác — phong cách editorial/brutalist, typography đậm, cuộn kể chuyện theo từng chương. Thiết kế & phát triển toàn bộ, deploy trên Vercel.',
    tags: ['HTML/CSS/JS', 'Editorial design', 'Vercel'],
  },
  {
    slug: 'mln111',
    title: 'Tồn tại xã hội & Ý thức',
    url: 'https://mln-111-lilac-zeta.vercel.app/',
    tag: 'Triết học Mác–Lênin',
    desc: 'Website học liệu tương tác phân tích nguyên lý duy vật lịch sử — kiểu tạp chí vintage 1859, tích hợp mục Hỏi AI và mini game ôn tập.',
    tags: ['Vintage editorial', 'Hỏi AI', 'Mini game'],
  },
];

export const PROJECTS = [
  {
    slug: 'ceofun',
    title: 'CEO Fun',
    tag: 'E-commerce · Công nghệ',
    style: 'Marketplace · Blue',
    tone: '#1f6ff5',
    desc: 'Sàn công nghệ chuẩn marketplace: mega banner trả góp, deal giảm giá, lưới sản phẩm dày thông số — nhịp bố cục kiểu TGDĐ/CellphoneS.',
    featured: true,
  },
  {
    slug: 'yara',
    title: 'Yara',
    tag: 'E-commerce · Thời trang bé',
    style: 'Editorial · Minimal',
    tone: '#2ab7b0',
    desc: 'Concept "Nhẹ như bông" — nền kem thanh lịch, khoảng trắng rộng, typography mảnh, ảnh lifestyle thật.',
  },
  {
    slug: 'mochi',
    title: 'MOCHI',
    tag: 'E-commerce · Thời trang bé',
    style: 'Pastel · Neumorphism',
    tone: '#a78bfa',
    desc: 'Concept "mềm như mây, xinh như kẹo" — nền tím pastel, bóng đổ mềm, danh mục hình tròn nổi.',
  },
  {
    slug: 'khoi',
    title: 'Khối',
    tag: 'E-commerce · PC & Linh kiện',
    style: 'Dark · Flash sale',
    tone: '#2f6bff',
    desc: 'Hệ thống máy tính & linh kiện — header dark, flash sale đếm ngược, thẻ sản phẩm kèm thanh "đã bán" thúc đẩy chốt đơn.',
  },
  {
    slug: 'trau',
    title: 'Trâu Gaming',
    tag: 'E-commerce · PC Gaming',
    style: 'Dark · Neon',
    tone: '#a855f7',
    desc: 'PC gaming cao cấp — nền tối, neon tím hồng, flash sale đếm ngược, chất "trùm" đúng gu game thủ.',
  },
  {
    slug: 'zap',
    title: 'ZAP',
    tag: 'E-commerce · Công nghệ',
    style: 'Minimal · Gen Z',
    tone: '#fa6c8d',
    desc: 'Đồ công nghệ cho học sinh – sinh viên: bố cục thoáng, màu pastel tương phản, giá nổi bật.',
  },
  {
    slug: 'bip',
    title: 'Bíp',
    tag: 'E-commerce · Audio',
    style: 'Playful · Bold outline',
    tone: '#ff6b57',
    desc: 'Tai nghe & loa cho người trẻ — viền đậm cá tính, icon doodle, bố cục card bất đối xứng.',
  },
];

/* Ảnh dùng cho vòng 3D ở hero — chính sản phẩm thật */
export const GALLERY_3D = [
  'assets/projects/mln/thumb.webp',
  'assets/projects/mln111/thumb.webp',
  'assets/projects/ceofun/thumb.webp',
  'assets/projects/khoi/thumb.webp',
  'assets/projects/yara/thumb.webp',
  'assets/projects/trau/thumb.webp',
];

/* Báo cáo phân tích dữ liệu — biểu đồ trích từ báo cáo Word */
export const DOCS = [
  {
    slug: 'doc-shoppers',
    title: 'Hành vi mua sắm online',
    note: 'Ma trận tương quan các đặc trưng số',
    meta: 'Python · pandas · matplotlib — trích từ báo cáo Word',
  },
  {
    slug: 'doc-mobile',
    title: 'Phân khúc giá điện thoại',
    note: 'Violin plot — phân bố RAM theo bậc giá',
    meta: 'Python · seaborn — trích từ báo cáo Word',
  },
  {
    slug: 'doc-health',
    title: 'Dự đoán rủi ro sức khỏe',
    note: 'Confusion matrix — Random Forest',
    meta: 'Python · scikit-learn — trích từ báo cáo Word',
  },
];

export const SKILLS = [
  { name: 'Photoshop', note: 'Thiết kế UI hoàn chỉnh từ wireframe đến pixel cuối', group: 'Thiết kế' },
  { name: 'Figma', note: 'Prototype, component, design system', group: 'Thiết kế' },
  { name: 'UI / UX', note: 'Bố cục, phân cấp thị giác, màu & typography', group: 'Thiết kế' },
  { name: 'HTML / CSS', note: 'Semantic, animation, layout hiện đại', group: 'Phát triển' },
  { name: 'JavaScript', note: 'Tương tác, hiệu ứng cuộn, DOM', group: 'Phát triển' },
  { name: 'React', note: 'Component, hooks — chính website này viết bằng React', group: 'Phát triển' },
  { name: 'Responsive', note: 'Mobile-first, mọi kích thước màn hình', group: 'Phát triển' },
  { name: 'Deploy', note: 'Vercel, Git, đưa sản phẩm chạy thật', group: 'Phát triển' },
];
