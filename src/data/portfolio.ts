export interface ProjectItem {
  id: string;
  num: string;
  tone: 'tone-dark' | 'tone-ivory' | 'tone-graphite' | 'tone-light';
  categoryKey: string;
  statusKey: string;
  title: string;
  descEn: string;
  descId: string;
  tags: string[];
  image: string;
  imageAlt: string;
  liveUrl?: string;
  liveLabelKey?: 'prj_live_play' | 'prj_live_product' | 'prj_live_site';
  featured?: boolean;
  filterGroup: 'game' | 'web' | 'sec' | 'product';
}

export interface CertificateItem {
  id: string;
  num: string;
  issuer: string;
  title: string;
  pdfPath: string;
  thumbImage: string;
}

export const SITE_META = {
  brand: 'SEINDEVSTUDIO',
  concept: 'THE DIGITAL CRAFT',
  tagline: 'The Person Behind The Digital Craft.',
  owner: 'Muhammad Husein Al Hafidz',
  location: 'Bukittinggi, Indonesia',
  year: '2026',
  socials: {
    github: 'https://github.com/SeinDevStudio',
    instagram: 'https://www.instagram.com/sein69___?bqrl=MXIzdGdwNTZvaDgxMw==',
    tiktok: 'https://www.tiktok.com/@sein.dev.studio',
    whatsapp: 'https://wa.me/6282371734112',
    lynk: 'https://lynk.id/seindevstudio',
    linkedin: 'https://www.linkedin.com/in/muhammad-husein-alhafidz',
    jasa: 'https://jasa.seindevstudio.web.id',
  },
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'kasirku',
    num: '01',
    tone: 'tone-ivory',
    categoryKey: 'Digital Product · POS',
    statusKey: 'React · TypeScript · Offline PWA',
    title: 'KasirKu — POS & Pembukuan UMKM (1 Perangkat)',
    descEn:
      'Offline-ready point-of-sale and bookkeeping PWA for Indonesian SMEs (one-time payment, Rp 0/month): switchable analytics charts, multi-level unit conversions, camera/USB barcode scanner, Cash/QRIS/Bank wallets, 58/80mm thermal & A4 PDF invoices with PNG signature, and optional Gemini AI helper.',
    descId:
      'Aplikasi kasir (POS) dan pembukuan UMKM 100% offline/PWA sekali bayar (Rp 0/bulan) untuk 1 perangkat: grafik analitik, konversi satuan bertingkat, scan barcode HP/USB, dompet Kas/QRIS/Bank, struk thermal 58/80mm & Invoice A4 PDF + cap PNG, serta asisten AI Gemini opsional.',
    tags: ['React', 'PWA', 'Offline', 'Lynk.id'],
    image: '/media/projects/kasirku-1.webp',
    imageAlt: 'KasirKu POS dan pembukuan UMKM dashboard screenshot',
    liveUrl: 'https://lynk.id/seindevstudio/gqyjwqwz9qdd',
    liveLabelKey: 'prj_live_product',
    featured: true,
    filterGroup: 'product',
  },
  {
    id: 'kasirku-multi-device',
    num: '02',
    tone: 'tone-light',
    categoryKey: 'Digital Product · Multi-Device POS',
    statusKey: 'React · PWA · Cloud Auto-Sync',
    title: 'KasirKu — Paket Multi-Device (5 Perangkat)',
    descEn:
      'All KasirKu v3.1 features plus automated private cloud sync across up to 5 phones and laptops (one-time payment, zero server setup): cashier input on staff phone syncs live to owner phone & laptop, role-based PIN access, and seamless offline-first fallback.',
    descId:
      'Seluruh fitur KasirKu v3.1 ditambah sinkronisasi cloud privat otomatis hingga 5 HP & Laptop (sekali bayar, 0 setup ribet): kasir di HP karyawan langsung tersinkron ke HP pemilik & laptop, pisah hak akses PIN Pemilik/Kasir, dan tetap lancar meski WiFi mati.',
    tags: ['Multi-Device', 'Cloud Sync', 'PWA', 'Lynk.id'],
    image: '/media/projects/kasirku-1.webp',
    imageAlt: 'KasirKu Multi-Device POS sinkron otomatis 5 perangkat screenshot',
    liveUrl: 'https://lynk.id/seindevstudio/1ekvd4xx6nl4',
    liveLabelKey: 'prj_live_product',
    featured: true,
    filterGroup: 'product',
  },
  {
    id: 'kasku',
    num: '03',
    tone: 'tone-dark',
    categoryKey: 'Digital Product · Finance',
    statusKey: 'PWA · Voice & Receipt AI · Offline',
    title: 'Kasku v3 — Buku Kas Pribadi AI',
    descEn:
      'Private-banking styled personal finance PWA with zero monthly subscription (up to 3 devices): full-control AI assistant via text, voice notes (VN), or receipt photos with 1-click Undo, multi-wallet transfers, monthly budgets, recurring bills, debts, savings goals, hide-balance toggle, and CSV/PDF export.',
    descId:
      'Aplikasi buku kas pribadi bergaya bank privat sekali bayar (hingga 3 perangkat, offline PWA): asisten AI full-control lewat teks, rekam suara (VN), atau foto struk lengkap dengan Undo 1-klik, multi-dompet, budget bulanan, tagihan rutin, hutang-piutang, target tabungan, sembunyikan saldo, serta ekspor CSV/PDF.',
    tags: ['PWA', 'VN AI', 'Offline', 'Lynk.id'],
    image: '/media/projects/kasku-1.webp',
    imageAlt: 'Kasku v3 buku kas pribadi gaya bank screenshot',
    liveUrl: 'https://lynk.id/seindevstudio/rw75dmeq9j8k',
    liveLabelKey: 'prj_live_product',
    featured: true,
    filterGroup: 'product',
  },
  {
    id: 'manajemen-jasa',
    num: '04',
    tone: 'tone-graphite',
    categoryKey: 'Studio Platform',
    statusKey: 'Astro · Order Tracking · API Hub',
    title: 'Manajemen Jasa — SeinDevStudio',
    descEn:
      'Bilingual web service and live order-tracking platform for SeinDevStudio featuring transparent pricing, automated unique order codes, WhatsApp & Telegram notifications, and printable PDF order receipts.',
    descId:
      'Platform layanan pembuatan website dan pelacakan pesanan SeinDevStudio (ID/EN) dengan paket harga transparan, kode lacak otomatis, notifikasi WhatsApp & Telegram, serta struk pesanan PDF.',
    tags: ['Astro', 'Order Tracking', 'API', 'UI/UX'],
    image: '/media/projects/manajemen-jasa-1.webp',
    imageAlt: 'Manajemen Jasa SeinDevStudio web platform screenshot',
    liveUrl: 'https://jasa.seindevstudio.web.id',
    liveLabelKey: 'prj_live_site',
    featured: true,
    filterGroup: 'web',
  },
  {
    id: 'game-edukasi-ips',
    num: '05',
    tone: 'tone-light',
    categoryKey: 'Thesis Project',
    statusKey: 'Unity · Educational Game',
    title: 'Chronicles of Nusantara (Game Edukasi IPS)',
    descEn:
      '2D history educational adventure and quiz game applying Fisher-Yates Shuffle randomization, four mini-games, boss quiz, and teacher dashboard.',
    descId:
      'Game petualangan dan kuis sejarah IPS 2D dengan algoritma Fisher-Yates Shuffle, empat mini-game, boss quiz, dan dashboard guru.',
    tags: ['Unity', 'C#', 'Supabase', 'Fisher-Yates'],
    image: '/media/projects/game-ips-1.webp',
    imageAlt: 'Game Edukasi IPS — Chronicles of Nusantara screenshot',
    featured: true,
    filterGroup: 'game',
  },
  {
    id: 'cyber-breach-firewall-escape',
    num: '06',
    tone: 'tone-dark',
    categoryKey: 'Game Dev',
    statusKey: 'Three.js · TypeScript · WebGL',
    title: 'Cyber Breach: Firewall Escape',
    descEn:
      '3D third-person stealth infiltration game built with Three.js and TypeScript featuring 5 fortified server sectors, line-of-sight patrol drones, firewall lasers, phase dash, and procedural Web Audio synth.',
    descId:
      'Game stealth infiltrasi 3D third-person berbasis Three.js dan TypeScript dengan 5 sektor server, drone patroli line-of-sight, laser firewall, phase dash, dan audio synth prosedural.',
    tags: ['Three.js', 'TypeScript', 'WebGL', 'Web Audio'],
    image: '/media/projects/cyber-breach-1.webp',
    imageAlt: 'Cyber Breach: Firewall Escape 3D stealth game screenshot',
    featured: true,
    filterGroup: 'game',
  },
  {
    id: 'bug-hunter-assistant',
    num: '07',
    tone: 'tone-ivory',
    categoryKey: 'Cyber Security',
    statusKey: 'Next.js · Supabase · Gemini AI',
    title: 'Purple Team Security Hub',
    descEn:
      'Private Red & Blue Team security operations hub featuring OWASP WSTG target checklists, SSRF-hardened passive header & recon scanner, Blue Team hardening config generator, and Gemini AI bug report & SOC incident triage.',
    descId:
      'Workspace keamanan Red Team & Blue Team dengan checklist OWASP WSTG, passive security header scanner anti-SSRF, generator konfigurasi hardening server, serta asisten AI Gemini untuk laporan bug bounty dan SOC triage.',
    tags: ['Next.js', 'Supabase', 'Gemini AI', 'AppSec'],
    image: '/media/projects/bug-hunter-1.webp',
    imageAlt: 'Purple Team Security Hub dashboard screenshot',
    featured: true,
    filterGroup: 'sec',
  },
  {
    id: 'pencatat-keuangan-ai',
    num: '08',
    tone: 'tone-graphite',
    categoryKey: 'Web App · PWA',
    statusKey: 'Next.js · Supabase · Gemini AI',
    title: 'Catatan Keuangan AI',
    descEn:
      'Private single-user personal finance ledger and PWA featuring natural-language transaction parsing, receipt scanning, monthly category budget limits, Gemini Q&A insights, and PDF report export.',
    descId:
      'Aplikasi web dan PWA pencatat keuangan pribadi dengan input bahasa alami, scan foto struk, batas anggaran kategori bulanan, tanya jawab Gemini AI, serta ekspor laporan PDF.',
    tags: ['Next.js', 'Supabase', 'Gemini AI', 'PWA'],
    image: '/media/projects/pencatat-keuangan-1.webp',
    imageAlt: 'Catatan Keuangan AI personal finance tracker screenshot',
    featured: false,
    filterGroup: 'web',
  },
  {
    id: 'kursusku',
    num: '09',
    tone: 'tone-light',
    categoryKey: 'Client Work',
    statusKey: 'Laravel · Vite',
    title: 'KursusKu',
    descEn:
      'Custom course platform website developed for a client using Laravel and Vite with structured course catalog and registration flow.',
    descId:
      'Website platform kursus kustom yang dikembangkan untuk klien menggunakan Laravel dan Vite dengan katalog kursus dan alur pendaftaran.',
    tags: ['Laravel', 'Vite', 'PHP'],
    image: '/media/projects/kursusku-1.webp',
    imageAlt: 'KursusKu course platform website screenshot',
    featured: false,
    filterGroup: 'web',
  },
  {
    id: 'jam-terakhir',
    num: '10',
    tone: 'tone-dark',
    categoryKey: 'Personal Project',
    statusKey: 'Roblox Studio · Co-op Horror',
    title: 'Jam Terakhir',
    descEn:
      'Atmospheric Indonesian co-op horror experience built in Roblox Studio featuring multi-chapter progression, randomized roles, and three-place architecture.',
    descId:
      'Pengalaman horor co-op bernuansa Indonesia di Roblox Studio dengan progresi multi-bab, peran acak, dan arsitektur tiga place.',
    tags: ['Roblox Studio', 'Luau', 'GDD'],
    image: '/media/projects/jam-terakhir-1.webp',
    imageAlt: 'Jam Terakhir Roblox co-op horror screenshot',
    featured: false,
    filterGroup: 'game',
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-cisco-defense-analyst',
    num: '01 · Cisco · 2026',
    issuer: 'Cisco Networking Academy',
    title: 'Cybersecurity Defense Analyst Pathway Exam',
    pdfPath: '/docs/certificate-cybersecurity-defense-analyst.pdf',
    thumbImage: '/media/certificates/cert-cisco-defense-analyst.webp',
  },
  {
    id: 'cert-redteam-ccep',
    num: '02 · Red Team Leaders · 2026',
    issuer: 'Red Team Leaders',
    title: 'Certified Cybersecurity Educator Professional (CCEP)',
    pdfPath: '/docs/certificate-ccep-red-team-leaders.pdf',
    thumbImage: '/media/certificates/cert-redteam-ccep.webp',
  },
  {
    id: 'cert-mcp',
    num: '03 · Anthropic',
    issuer: 'Anthropic',
    title: 'Model Context Protocol: Advanced Topics',
    pdfPath: '/docs/certificate-drkxme6wzeyf-1796080157.pdf',
    thumbImage: '/media/certificates/cert-anthropic-mcp.webp',
  },
  {
    id: 'cert-redteam-bug-bounty',
    num: '04 · Red Team Leaders · 2026',
    issuer: 'Red Team Leaders',
    title: 'Introduction to Bug Bounty',
    pdfPath: '/docs/certificate-introduction-to-bug-bounty.pdf',
    thumbImage: '/media/certificates/cert-redteam-bug-bounty.webp',
  },
  {
    id: 'cert-cisco-cybersecurity',
    num: '05 · Cisco · 2026',
    issuer: 'Cisco Networking Academy',
    title: 'Introduction to Cybersecurity',
    pdfPath: '/docs/certificate-introduction-to-cybersecurity.pdf',
    thumbImage: '/media/certificates/cert-cisco-cybersecurity.webp',
  },
  {
    id: 'cert-claude-101',
    num: '06 · Anthropic',
    issuer: 'Anthropic',
    title: 'Claude 101',
    pdfPath: '/docs/certificate-p497yizg8usq-1796079576.pdf',
    thumbImage: '/media/certificates/cert-anthropic-claude-101.webp',
  },
];

export const EXPERTISE_LIST = [
  {
    key: 'game',
    num: '01',
    label: 'GAME DEV',
    metaEn: '01 — Interactive Worlds',
    metaId: '01 — Dunia Interaktif',
    descEn:
      '2D/3D educational and stealth games, co-op horror architecture, Augmented Reality, game design documents (GDD), storyboarding, and level design.',
    descId:
      'Game edukasi dan stealth 2D/3D, arsitektur horor co-op, Augmented Reality, dokumen desain game (GDD), storyboard, dan desain level.',
    tags: ['Unity (C#)', 'Roblox Studio (Luau)', 'Three.js', 'Godot', 'Construct 3'],
  },
  {
    key: 'web',
    num: '02',
    label: 'WEB DEV',
    metaEn: '02 — Custom Web & AI Systems',
    metaId: '02 — Sistem Web & AI Kustom',
    descEn:
      'Custom web platforms, AI-assisted web apps & PWAs, responsive interfaces, and structured backend/frontend engineering tailored to client workflows.',
    descId:
      'Platform web kustom, aplikasi web & PWA bertenaga AI, antarmuka responsif, dan rekayasa backend/frontend terstruktur sesuai kebutuhan klien.',
    tags: ['Next.js', 'TypeScript', 'Laravel', 'React', 'Astro', 'Supabase', 'Gemini AI'],
  },
  {
    key: 'sec',
    num: '03',
    label: 'BUG HUNTING',
    metaEn: '03 — Security & Defense',
    metaId: '03 — Keamanan & Pertahanan',
    descEn:
      'Bug exploration, OWASP WSTG web application security testing, defensive analysis, and vulnerability mitigation to build resilient digital systems.',
    descId:
      'Eksplorasi bug, pengujian keamanan aplikasi web berbasis OWASP WSTG, analisis pertahanan siber, dan mitigasi kerentanan sistem.',
    tags: ['OWASP WSTG', 'Web App Security', 'SOC Defense', 'Bug Hunting'],
  },
] as const;
