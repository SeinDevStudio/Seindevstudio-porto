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
  liveLabelKey?: 'prj_live_play' | 'prj_live_product';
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
    id: 'cyber-breach-firewall-escape',
    num: '01',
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
    liveUrl: 'https://cyber-breach-firewall-escape.vercel.app',
    liveLabelKey: 'prj_live_play',
    featured: true,
    filterGroup: 'game',
  },
  {
    id: 'bug-hunter-assistant',
    num: '02',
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
    num: '03',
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
    featured: true,
    filterGroup: 'web',
  },
  {
    id: 'game-edukasi-ips',
    num: '04',
    tone: 'tone-light',
    categoryKey: 'Thesis Project',
    statusKey: 'Unity · Educational Game',
    title: 'Game Edukasi IPS',
    descEn:
      'Chronicles of Nusantara — 2D history educational adventure and quiz game applying Fisher-Yates Shuffle randomization, four mini-games, boss quiz, and teacher dashboard.',
    descId:
      'Chronicles of Nusantara — game petualangan dan kuis sejarah IPS dengan algoritma Fisher-Yates Shuffle, empat mini-game, boss quiz, dan dashboard guru.',
    tags: ['Unity', 'C#', 'Supabase', 'Fisher-Yates'],
    image: '/media/projects/game-ips-1.webp',
    imageAlt: 'Game Edukasi IPS — Chronicles of Nusantara screenshot',
    featured: true,
    filterGroup: 'game',
  },
  {
    id: 'jam-terakhir',
    num: '05',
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
    featured: true,
    filterGroup: 'game',
  },
  {
    id: 'manajemen-jasa',
    num: '06',
    tone: 'tone-ivory',
    categoryKey: 'Studio Platform',
    statusKey: 'Web Application · Order Tracking',
    title: 'Manajemen Jasa',
    descEn:
      'Web service and order-tracking platform for SeinDevStudio featuring service catalog, transparent pricing, and unique order code lookup.',
    descId:
      'Platform layanan pembuatan website dan pelacakan pesanan SeinDevStudio dengan katalog layanan, harga transparan, dan kode pelacakan unik.',
    tags: ['Web App', 'Order Tracking', 'UI/UX'],
    image: '/media/projects/manajemen-jasa-1.webp',
    imageAlt: 'Manajemen Jasa SeinDevStudio web platform screenshot',
    featured: true,
    filterGroup: 'web',
  },
  {
    id: 'kursusku',
    num: '07',
    tone: 'tone-graphite',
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
    id: 'template-bauhaus',
    num: '08',
    tone: 'tone-light',
    categoryKey: 'Digital Product',
    statusKey: 'HTML · CSS · GSAP',
    title: 'Template Portofolio: Bauhaus',
    descEn:
      'Modular Bauhaus-inspired portfolio template featuring bold asymmetric grids, primary color accents, bilingual ID/EN support, light/dark modes, and bidirectional GSAP ScrollTrigger motion.',
    descId:
      'Template website portofolio bergaya Bauhaus dengan grid asimetris tegas, aksen warna primer, dukungan bilingual ID/EN, mode terang/gelap, dan animasi GSAP ScrollTrigger dua arah.',
    tags: ['HTML', 'CSS', 'GSAP', 'Lynk.id'],
    image: '/media/projects/template-bauhaus-1.webp',
    imageAlt: 'Template Portofolio Bauhaus Edition screenshot',
    liveUrl: 'https://lynk.id/seindevstudio/0pg9rpjpegyl',
    liveLabelKey: 'prj_live_product',
    featured: false,
    filterGroup: 'product',
  },
  {
    id: 'template-liquid-glass',
    num: '09',
    tone: 'tone-dark',
    categoryKey: 'Digital Product',
    statusKey: 'HTML · CSS · GSAP',
    title: 'Template Portofolio: Liquid Glass',
    descEn:
      'Modern glassmorphism portfolio template featuring frosted translucent panels, dynamic gradient backdrop, bilingual ID/EN support, light/dark themes, and single-file data.js customization.',
    descId:
      'Template website portofolio bergaya Liquid Glass dengan panel kaca buram transparan, latar gradien dinamis, dukungan bilingual ID/EN, mode terang/gelap, dan kustomisasi mudah lewat data.js.',
    tags: ['HTML', 'CSS', 'GSAP', 'Lynk.id'],
    image: '/media/projects/template-liquid-glass-1.webp',
    imageAlt: 'Template Portofolio Liquid Glass screenshot',
    liveUrl: 'https://lynk.id/seindevstudio/46nz0jnw75j2',
    liveLabelKey: 'prj_live_product',
    featured: false,
    filterGroup: 'product',
  },
  {
    id: 'template-manga',
    num: '10',
    tone: 'tone-ivory',
    categoryKey: 'Digital Product',
    statusKey: 'HTML · CSS · GSAP',
    title: 'Template Portofolio: Manga',
    descEn:
      'Japanese comic-inspired portfolio template with crisp ink panel borders, halftone screentone textures, speed lines, Manga Paper/Dark Ink themes, and GSAP ScrollTrigger animations.',
    descId:
      'Template website portofolio bergaya Manga Jepang dengan bingkai panel tinta tegas, tekstur halftone screentone, speed lines, tema Manga Paper/Dark Ink, serta animasi GSAP ScrollTrigger.',
    tags: ['HTML', 'CSS', 'GSAP', 'Lynk.id'],
    image: '/media/projects/template-manga-1.webp',
    imageAlt: 'Template Portofolio Manga Edition screenshot',
    liveUrl: 'https://lynk.id/seindevstudio/5dkzg3ed7o00',
    liveLabelKey: 'prj_live_product',
    featured: false,
    filterGroup: 'product',
  },
  {
    id: 'portofolio-archive',
    num: '11',
    tone: 'tone-graphite',
    categoryKey: 'Web Design',
    statusKey: 'Portfolio Iteration',
    title: 'Portofolio',
    descEn:
      'Earlier developer portfolio iteration showcasing full-stack web engineering, game logic systems, and dark editorial interface styling.',
    descId:
      'Iterasi portofolio pengembang sebelumnya yang menampilkan rekayasa web full-stack, sistem logika game, dan antarmuka editorial gelap.',
    tags: ['Frontend', 'UI Design', 'Responsive'],
    image: '/media/projects/portofolio-1.webp',
    imageAlt: 'Portofolio SeinDevStudio earlier web iteration screenshot',
    featured: false,
    filterGroup: 'web',
  },
  {
    id: 'katalog-umkm-whatsapp',
    num: '12',
    tone: 'tone-light',
    categoryKey: 'Digital Product',
    statusKey: 'HTML · CSS · JS · BYOK AI',
    title: 'Web Katalog UMKM + Order WhatsApp',
    descEn:
      'Subscription-free digital storefront template for small businesses with WhatsApp checkout cart, no-code visual editor, promo variants, and optional BYOK AI copywriting helper.',
    descId:
      'Template web katalog UMKM tanpa langganan bulanan lengkap dengan keranjang order WhatsApp otomatis, editor visual tanpa koding, varian promo, dan asisten AI BYOK opsional.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Lynk.id'],
    image: '/media/projects/katalog-umkm-1.webp',
    imageAlt: 'Web Katalog UMKM + Order WhatsApp screenshot',
    liveUrl: 'https://lynk.id/seindevstudio/vex1kdn1xx52',
    liveLabelKey: 'prj_live_product',
    featured: false,
    filterGroup: 'product',
  },
  {
    id: 'invoice-hpp-generator',
    num: '13',
    tone: 'tone-dark',
    categoryKey: 'Digital Product',
    statusKey: 'HTML · CSS · JS · Offline',
    title: 'Invoice PDF A4 & Kalkulator HPP',
    descEn:
      'Offline-ready invoice, receipt, and COGS (HPP) calculator web app for freelancers and small businesses featuring instant A4 PDF print, JSON backup, and optional BYOK AI helper.',
    descId:
      'Aplikasi web offline pembuat invoice, kwitansi PDF A4 siap cetak, dan kalkulator HPP otomatis untuk freelancer dan usaha lengkap dengan backup JSON serta asisten AI BYOK opsional.',
    tags: ['HTML', 'CSS', 'Offline', 'Lynk.id'],
    image: '/media/projects/invoice-hpp-1.webp',
    imageAlt: 'Invoice PDF A4 dan Kalkulator HPP screenshot',
    liveUrl: 'https://lynk.id/seindevstudio/kwxpm4lzmov0',
    liveLabelKey: 'prj_live_product',
    featured: false,
    filterGroup: 'product',
  },
  {
    id: 'mediakit-kreator-pro',
    num: '14',
    tone: 'tone-ivory',
    categoryKey: 'Digital Product',
    statusKey: 'HTML · CSS · JS · ID/EN',
    title: 'Media Kit & Rate Card Kreator Pro',
    descEn:
      'Editorial media kit, sponsorship rate card, and link-in-bio template for content creators supporting bilingual ID/EN, light/dark themes, visual editor, and optional BYOK AI pitch helper.',
    descId:
      'Template media kit, rate card sponsorship, dan link-in-bio editorial untuk kreator dengan dukungan bilingual ID/EN, tema terang/gelap, editor visual, dan asisten AI BYOK opsional.',
    tags: ['HTML', 'CSS', 'ID/EN', 'Lynk.id'],
    image: '/media/projects/mediakit-kreator-1.webp',
    imageAlt: 'Media Kit dan Rate Card Kreator Pro screenshot',
    liveUrl: 'https://lynk.id/seindevstudio/yoxp2mm2eokp',
    liveLabelKey: 'prj_live_product',
    featured: false,
    filterGroup: 'product',
  },
  {
    id: 'boredbit',
    num: '15',
    tone: 'tone-light',
    categoryKey: 'Game Portal',
    statusKey: 'Astro · TypeScript · Web Audio',
    title: 'BoredBit',
    descEn:
      'Bilingual (EN/ID) tactile browser game portal featuring six original quick-play games (Block Drop, Tile Merge, Sky Hop, Daily Word, Tap Rush, and Path Escape) with daily seeded challenges, local streaks, procedural Web Audio BGM & SFX, and AdSense-ready layout.',
    descId:
      'Portal game browser bilingual (EN/ID) berisi enam game orisinal ringan (Susun Balok, Gabung Angka, Lompat Ritme, Tebak Kata Harian, Refleks Kilat, dan Jalur Cepat) lengkap dengan tantangan harian, streak lokal, BGM & SFX Web Audio prosedural, serta tata letak siap AdSense.',
    tags: ['Astro', 'TypeScript', 'Web Audio', 'EN/ID'],
    image: '/media/projects/boredbit-1.webp',
    imageAlt: 'BoredBit bilingual tactile browser game portal screenshot',
    liveUrl: 'https://boredbit.vercel.app',
    liveLabelKey: 'prj_live_play',
    featured: true,
    filterGroup: 'game',
  },
  {
    id: 'kasirku',
    num: '16',
    tone: 'tone-ivory',
    categoryKey: 'Digital Product · POS',
    statusKey: 'React · TypeScript · Offline PWA',
    title: 'KasirKu — POS & Pembukuan UMKM',
    descEn:
      'Offline-ready point-of-sale and bookkeeping PWA for Indonesian SMEs with switchable analytics charts (Bar, Line, Area, Donut), universal multi-level unit conversions, camera barcode scanner (EAN-13/QR), thermal 58/80mm & A5/A4 PDF invoices with PNG signature, multi-user PIN roles, Excel/PDF exports, and optional Gemini AI helper.',
    descId:
      'Aplikasi kasir (POS) dan pembukuan UMKM 100% offline/PWA tanpa biaya langganan, lengkap dengan Dashboard analitik grafik (Batang, Garis, Area, Donut), konversi satuan bertingkat universal, scan barcode kamera (EAN-13/QR), struk thermal 58/80mm & Invoice A4 PDF + TTD PNG, multi-akun PIN, ekspor Excel/PDF, dan asisten AI Gemini opsional.',
    tags: ['React', 'PWA', 'Offline', 'Lynk.id'],
    image: '/media/projects/kasirku-1.webp',
    imageAlt: 'KasirKu POS dan pembukuan UMKM dashboard screenshot',
    liveUrl: 'https://lynk.id/seindevstudio/gqyjwqwz9qdd',
    liveLabelKey: 'prj_live_product',
    featured: true,
    filterGroup: 'product',
  },
  {
    id: 'kasku',
    num: '17',
    tone: 'tone-dark',
    categoryKey: 'Digital Product · Finance',
    statusKey: 'HTML · CSS · JS · Offline PWA',
    title: 'Kasku v2 — Buku Kas Pribadi AI',
    descEn:
      'Private-banking styled personal finance PWA with zero subscription: record via text, voice notes (VN), or receipt photos, switchable cashflow & category charts, multi-wallet transfers, monthly budgets, recurring bills, debts/receivables, savings goals, privacy hide-balance toggle, CSV/PDF export, live model loader, and optional read-only desktop MCP server.',
    descId:
      'Aplikasi buku kas pribadi bergaya bank privat tanpa biaya langganan (offline PWA): catat pakai teks, rekam suara (VN AI), atau foto struk, grafik multi-jenis, multi-dompet & transfer, budget bulanan, tagihan rutin, hutang-piutang, target tabungan, tombol sembunyikan saldo, ekspor CSV/PDF, tombol Muat Model aktif, plus bonus MCP server desktop read-only.',
    tags: ['PWA', 'VN AI', 'Offline', 'Lynk.id'],
    image: '/media/projects/kasku-1.webp',
    imageAlt: 'Kasku v2 buku kas pribadi gaya bank screenshot',
    liveUrl: 'https://lynk.id/seindevstudio/zvxgqoj0m164',
    liveLabelKey: 'prj_live_product',
    featured: true,
    filterGroup: 'product',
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
