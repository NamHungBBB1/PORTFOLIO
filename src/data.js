/* ═══════════ DỮ LIỆU DỰ ÁN & KỸ NĂNG ═══════════ */

export const PAGE_LABELS = ['Trang chủ', 'Danh mục', 'Chi tiết', 'Giỏ hàng'];

/* Dự án chính — mỗi dự án là một cảnh cuộn riêng */
export const MAIN = [
  {
    slug: 'kze',
    title: 'Kidz Economy',
    short: 'KZE',
    role: 'Dự án đã support · làm trọn gói',
    year: '2026',
    tag: 'App giáo dục tài chính cho trẻ 8–14 tuổi',
    desc: 'Trẻ làm việc nhà → nhận Kidz Coins → tiết kiệm, đổi thưởng. Support trọn gói cho nhóm: hệ thống phía sau, app điện thoại, website + trang quản trị, máy chủ, quy trình đưa bản mới lên và hồ sơ lên store.',
    badges: ['Giải Xuất sắc EXE101', 'Trường tài trợ 50 triệu', 'Live trên App Store'],
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/vn/app/id6791623819' },
      { label: 'kidzeconomy.com.vn', url: 'https://kidzeconomy.com.vn' },
    ],
  },
  {
    slug: 'moco',
    title: 'Moco',
    short: 'Moco',
    role: 'Dự án đã support · đang phát triển',
    year: '2026 –',
    tag: 'Nền tảng đặt lịch làm đẹp: nhiều tiệm + thợ tự do',
    desc: 'Support trọn gói từ ý tưởng nói miệng tới sản phẩm: chốt nghiệp vụ, thiết kế hệ thống, thương hiệu (logo hộp phấn, linh vật thỏ pixel) và landing. Đang ở giai đoạn đầu: chốt thiết kế trước khi dựng phần lõi.',
    badges: ['Đang phát triển · G0', 'Thương hiệu tự dựng', 'Landing đã chạy'],
    links: [{ label: 'moco.com.vn', url: 'https://moco.com.vn' }],
  },
];

/* Website đang chạy thật */
export const LIVE = [
  {
    slug: 'mln',
    title: 'ĐỘC QUYỀN',
    url: 'https://mln-211.vercel.app/',
    tag: 'Kinh tế chính trị Mác–Lênin',
    desc: 'Website thuyết trình tương tác — phong cách editorial/brutalist, typography đậm, cuộn kể chuyện theo từng chương. Thiết kế và làm toàn bộ, đang chạy thật.',
    tags: ['Editorial design', 'Cuộn kể chuyện'],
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

/* Báo cáo phân tích dữ liệu — biểu đồ trích từ báo cáo Word */
export const DOCS = [
  {
    slug: 'doc-shoppers',
    title: 'Hành vi mua sắm online',
    note: 'Ma trận tương quan các đặc trưng số',
    meta: 'Trích từ báo cáo phân tích',
  },
  {
    slug: 'doc-mobile',
    title: 'Phân khúc giá điện thoại',
    note: 'Violin plot — phân bố RAM theo bậc giá',
    meta: 'Trích từ báo cáo phân tích',
  },
  {
    slug: 'doc-health',
    title: 'Dự đoán rủi ro sức khỏe',
    note: 'Confusion matrix — Random Forest',
    meta: 'Trích từ báo cáo phân tích',
  },
];
