import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, 
  ChevronRight, 
  ChevronLeft, 
  X, 
  Briefcase,
  GraduationCap,
  Layers,
  ExternalLink,
  User,
  ShoppingBag,
  Menu
} from 'lucide-react';
const Instagram = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);


/* --- DATA & CONFIGURATION --- */

const PERSONAL_INFO = {
  name: "Bintang Ramadhan Surya Syahputra",
  fullName: "Bintang Ramadhan Surya Syahputra",
  role: "Digital Marketing & Creative Design",
  location: "Kota Depok, Jawa Barat, Indonesia",
  email: "binramadsyah@gmail.com",
  phone: "+62 899 7100 044",
  social: {
    instagram: "https://www.instagram.com/xy.bynnn?igsh=ZWF6enhkNGFseHI%3D&utm_source=qr", 
    tiktok: "https://www.tiktok.com/@bynshop.id?_r=1&_t=ZS-92vAhWxm64L",
    whatsapp: "https://wa.me/628997100044",
    linkedin: "#"
  },
  summary: "Lulusan SMA MIPA dengan pengalaman komprehensif di bidang operasional, pelayanan pelanggan, dan pengelolaan bisnis mandiri. Memiliki kedisiplinan tinggi, kesiapan fisik yang baik, dan terbiasa bekerja secara cepat sesuai SOP baik secara mandiri maupun dalam tim. Sangat siap untuk memberikan kontribusi terbaik di berbagai posisi operasional dan pelayanan."
};

const EXPERIENCES = [
  {
    company: "BynStore ID",
    role: "Pengelola Toko Online (Usaha Mandiri)",
    period: "September 2022 – Sekarang",
    desc: [
      "Melayani transaksi unit iPhone di berbagai platform dan melakukan Quality Control (QC) detail sebelum transaksi COD.",
      "Memfoto, mengedit, dan mengunggah konten produk beserta deskripsi dan harganya ke media sosial."
    ]
  },
  {
    company: "PT Astro Technologies Indonesia",
    role: "Picker Packer",
    period: "September 2026 – November 2026",
    desc: [
      "Memproses pesanan secara akurat dan mengambil produk berdasarkan Storage Location (SLOC) di area gudang dalam batas waktu yang ditentukan.",
      "Mengemas produk pesanan pelanggan menggunakan packing kit yang aman dan sesuai standar ukuran."
    ]
  },
  {
    company: "PT Idea Karya Pratama",
    role: "Desain Grafis",
    period: "Mei 2024 – Juni 2026",
    desc: [
      "Mengerjakan desain grafis sesuai spesifikasi dan memproses revisi hingga mendapat persetujuan (ACC) klien.",
      "Menyiapkan dan meneruskan file desain final yang sudah disetujui ke bagian percetakan."
    ]
  },
  {
    company: "Sajjad Muslim Apparel",
    role: "Editor Foto Produk",
    period: "Desember 2024 – Desember 2025",
    desc: [
      "Mengedit dan merevisi foto produk pakaian untuk kebutuhan katalog penjualan sesuai instruksi klien.",
      "Mengunggah foto produk yang telah disetujui langsung ke berbagai platform media sosial toko."
    ]
  }
];

const EDUCATION = [
  {
    school: "MA Bina Insan Mulia Al Mawahib Kota Bandung",
    major: "Jurusan MIPA",
    period: "2019 – 2022",
    desc: [
      "Nilai Rata-Rata: 83,06"
    ]
  }
];

const SKILLS = [
  "Operasional Gudang & Pengemasan",
  "Pengelolaan Toko Online & Media Sosial",
  "Pelayanan Pelanggan (Admin Chat) & Quality Control (QC)",
  "Desain Grafis & Editing Foto (Photoshop, Illustrator, CorelDRAW)",
  "Administrasi & Input Data Basic (Ms. Office, Excel)"
];

/* --- COMPONENT HELPERS --- */

// Placeholder generator (Fallback if image fails)
const getPlaceholder = (text, width=600, height=400) => 
  `https://placehold.co/${width}x${height}/18181b/dc2626?text=${encodeURIComponent(text)}`;

// Helper to convert Google Drive share links to THUMBNAIL links
const convertDriveLink = (url) => {
  if (typeof url !== 'string') return url;
  const cleanUrl = url.trim();

  if (!cleanUrl.includes('drive.google.com')) return cleanUrl;

  let id = null;
  const parts = cleanUrl.split(/\/d\//);
  if (parts.length > 1) {
    id = parts[1].split('/')[0];
  }
  if (!id && cleanUrl.includes('id=')) {
    const idMatch = cleanUrl.match(/id=([a-zA-Z0-9_-]+)/);
    if (idMatch) id = idMatch[1];
  }

  if (id) {
    id = id.split('?')[0];
    return `https://drive.google.com/thumbnail?id=${id}&sz=w1000`;
  }
  return cleanUrl;
};

/* --- IMAGE DATA --- */

const PORTFOLIO_IMAGES = {
  profile: [
    "https://drive.google.com/file/d/1tB0PrGIMcgqk0TmrLnLghutUIdqlzUVW/view?usp=drive_link",
    "https://drive.google.com/file/d/1CVErHpfJtyNdHPQE4GC9axENyzR8QEtn/view?usp=drive_link",
    "https://drive.google.com/file/d/1b8LbjDSK70tc-p70uKzsQaxrwkamL2fr/view?usp=drive_link"
  ],
  banner: [
    "https://drive.google.com/file/d/1CsFY5ttvJXz3jBvsds6D8SCfiCEtNBJr/view?usp=drive_link",
    "https://drive.google.com/file/d/1_yPNWeDuSpPJjb4zQMkU-wlZtf3zQtsn/view?usp=drive_link",
    "https://drive.google.com/file/d/1f5HlhVneeF7wR9u2yNitGDaTtvQOjf6w/view?usp=drive_link",
    "https://drive.google.com/file/d/19yaK3r6RSotoCTh1gP2XOX8UeCeZ4Fgg/view?usp=drive_link",
    "https://drive.google.com/file/d/13uwTLuLL7x_bfWA5PCNvGu2QM207xWCj/view?usp=drive_link",
    "https://drive.google.com/file/d/1maJLSTprFyHbgn5GcgvR2t3kcS1zik2A/view?usp=drive_link",
    "https://drive.google.com/file/d/1Zbj4Zhuo9MJg77__ZEyLtKc09qGaa2Fv/view?usp=drive_link",
    "https://drive.google.com/file/d/162Ucr9dHVdb7Iw_zlN5qmXV_H4dNA1mX/view?usp=drive_link",
    "https://drive.google.com/file/d/1Tigj9C2IS3G7An8DHG4rsFMvme8A2y9o/view?usp=drive_link",
    "https://drive.google.com/file/d/190A65TKL-fEwMUxuVylHB4VqDVqJx8JO/view?usp=drive_link",
    "https://drive.google.com/file/d/1BP-jBZHwsaV1KecfLPtvw2I678fldxKS/view?usp=drive_link",
    "https://drive.google.com/file/d/1o5XWQ0z0XXyuw8ysCbyB-bzxL0c10574/view?usp=drive_link",
    "https://drive.google.com/file/d/19fZRawT8p08YRldotQ3-XHBLRBihM_Ir/view?usp=drive_link",
    "https://drive.google.com/file/d/1jLv_ld4UHkAOyw-ujwyzVZxWXFkovRea/view?usp=drive_link",
    "https://drive.google.com/file/d/1hkauMOrrhNYM4sxk1pxhLoApXPsDPH8v/view?usp=drive_link",
    "https://drive.google.com/file/d/1M_afDnY3epAnmldRZ0MRIsUdbzLo17Zl/view?usp=drive_link",
    "https://drive.google.com/file/d/1hl_kxaAq8sqaVslrQMHtSB2-7PnxFKdm/view?usp=drive_link",
    "https://drive.google.com/file/d/1y26TuPuTYtadMJtMRP8PhlfrVdF-MKi-/view?usp=drive_link",
    "https://drive.google.com/file/d/1DNnBIrUNjHGgfqjnbXwVioDU_9wQNVNV/view?usp=drive_link",
    "https://drive.google.com/file/d/1tX6b8SUO6lY01FdhCjuxLqDfL_oLcDWi/view?usp=drive_link",
    "https://drive.google.com/file/d/17nMVZrBj9ZAfeBJ6FBW5NmQhq9NAUOZt/view?usp=drive_link",
    "https://drive.google.com/file/d/1Pm7THQghij5JdWZmv7jhZfwQ3r7115QU/view?usp=drive_link",
    "https://drive.google.com/file/d/1olblJ5Ju8zNLTyy65Q7JvuWR3SYkkOt5/view?usp=drive_link",
    "https://drive.google.com/file/d/1hiTir6s-Ci3lYyGV69AKMD1-Q-MNiyAw/view?usp=drive_link",
    "https://drive.google.com/file/d/1k9JmdBt-F-Rg8HLha979sFPyGKlZjhqT/view?usp=drive_link",
  ],
  wedding: [
    "https://drive.google.com/file/d/1mEEb6MSbkDMu4GJjSblWuX321Sv-uCXo/view?usp=drive_link",
    "https://drive.google.com/file/d/1jjDd4bAGziV7VoZVGW_CmDBfUBWXI8Kg/view?usp=drive_link",
  ],
  book: [
    "https://drive.google.com/file/d/1nDzzzL-evNYpc5AkFafzGdtUrVX8C76J/view?usp=drive_link",
    "https://drive.google.com/file/d/1Kq9cptWF1NpFvpwtu0DJHPY3MIyBbzny/view?usp=drive_link",
    "https://drive.google.com/file/d/1_tyis039LRDKYbSjHnacTXUsDh2_-UIA/view?usp=drive_link",
    "https://drive.google.com/file/d/1w74fFFXYHpfjAKchF7JAnhGCE8ufkZUY/view?usp=drive_link",
    "https://drive.google.com/file/d/1nWeHdaVUXYLu43jESK34ROuD5v9SyMWY/view?usp=drive_link",
    "https://drive.google.com/file/d/1vf247n3EgcBipCNNpkPDwNuzZARZIb-Z/view?usp=drive_link",
  ],
  calendar: [
    "https://drive.google.com/file/d/1r9k8h2ZPSjy8Wer6u4gEYumdUsHg45G-/view?usp=drive_link",
    "https://drive.google.com/file/d/1wouA1MmdVJUQshjHwP904KHbuZ-u7vb4/view?usp=drive_link",
  ],
  mockup: [
    "https://drive.google.com/file/d/1GRDQQ44Ehz7num6lNEywkYNTIiDf2osW/view?usp=drive_link",
    "https://drive.google.com/file/d/1LkWU2H2TWvv3i3aOISp4Q15tvLJdBCj3/view?usp=drive_link",
    "https://drive.google.com/file/d/12o0bsqhZLvWrxn0v5Zas8_p7w7_n6PSD/view?usp=drive_link",
    "https://drive.google.com/file/d/1M4BIgtxHmTkc-PwuSnE4K-QvEcJIBGGf/view?usp=drive_link",
  ],
  nametag: [
    "https://drive.google.com/file/d/1mvLm8wC8kIXr2zO0hlYqWCh_vAfNH2Y4/view?usp=drive_link",
  ],
  poster: [
    "https://drive.google.com/file/d/1ATGFMQHe4rzem-NGPUTqxU57oU80JHIV/view?usp=drive_link",
    "https://drive.google.com/file/d/1P5hSnzjf9deMhAiicK7TTpJa7qfK73GO/view?usp=drive_link",
    "https://drive.google.com/file/d/1yd4wwrkbmxJW-j9UqLzI8Zd-LpFMUGSd/view?usp=drive_link",
    "https://drive.google.com/file/d/1JwVgqVQ71ziWHDa5Kp2msMK8O5sG3yAz/view?usp=drive_link",
    "https://drive.google.com/file/d/17wcqzftNmP1NjsgFsh8D357ZTz28qrvv/view?usp=drive_link",
    "https://drive.google.com/file/d/1dN0pMXzbYFEBNMv1DvYSTbBmd4ar28t9/view?usp=drive_link",
  ],
  sticker: [
    "https://drive.google.com/file/d/1xmodkFo0ZgJmx7roNVy_f51_QExtPD-G/view?usp=drive_link",
    "https://drive.google.com/file/d/1Ce0VAFuY46JCrYfvigW6lcF8cD3Z5-Sk/view?usp=drive_link",
  ]
};

const SAJJAD_IMAGES = [
  "https://drive.google.com/file/d/1-CVmkWVH2tSvW0MqeA55kHdRWOAKKN2a/view?usp=drive_link",
  "https://drive.google.com/file/d/1z3Ttsjmj0RGfGgm0XcUb7hP_NziD2_Rl/view?usp=drive_link",
  "https://drive.google.com/file/d/1Ws4uEjYJz1L0PkLgnD4fAXKae7m5EnVC/view?usp=drive_link",
  "https://drive.google.com/file/d/1j8QjHZYmcbJN0lkQu0CYdfiLS9tEE4d5/view?usp=drive_link",
  "https://drive.google.com/file/d/1IuL4NkaW-uppHRi8ptCWptWFn8KkO0x0/view?usp=drive_link",
  "https://drive.google.com/file/d/1b_PvZhEc7Mviv49742iDVzTKoU4eRlpt/view?usp=drive_link",
  "https://drive.google.com/file/d/1g87eNBbI2AIj1WnSqYdvKg1E6Kinxowb/view?usp=drive_link",
];

const BYNSTORE_DATA = [
  {
    link: "https://www.instagram.com/p/DQTxw-ykYiq/?igsh=MWNzN3JiNHk2NXM0bQ==",
    images: [
      "https://drive.google.com/file/d/1A9N_qHnj1jhtmJi6hDWBxsBGP1B5vc7u/view?usp=drive_link",
      "https://drive.google.com/file/d/1ihA7v3FoYyTJhS-AmrrZaDlMms58lOvZ/view?usp=drive_link",
      "https://drive.google.com/file/d/1bqGCW71IDV-5m0CTr-V2op_LX6zv_DPk/view?usp=drive_link",
      "https://drive.google.com/file/d/1ccoMJr1Nm1NBMV-uEUSjR47yx0Wpw1Z_/view?usp=drive_link",
      "https://drive.google.com/file/d/1DFErDqPGvI6dMzD9vwDjThziZ1AG5zuw/view?usp=drive_link"
    ]
  },
  {
    link: "https://www.instagram.com/p/DPnvJyjEazr/?igsh=MnoyMzZhem5naXN1",
    images: [
      "https://drive.google.com/file/d/1MyrpxjCRqa8sSTg_CTgIU5mhGaKp36Pn/view?usp=drive_link",
      "https://drive.google.com/file/d/1bNTH7kKUkLd_K80Tm0lris650Y-bHdHU/view?usp=drive_link",
      "https://drive.google.com/file/d/1xkl0W0mANAhwoRrww5qE4JRkRGMZXnG6/view?usp=drive_link",
      "https://drive.google.com/file/d/1IyB86WFwS8sA2cliq4Qu1BkCMYQzvgvs/view?usp=drive_link"
    ]
  },
  {
    link: "https://www.instagram.com/p/DQdTs_DESmE/?igsh=MTByaGRrZTh5dXE4Yw==",
    images: [
      "https://drive.google.com/file/d/1Dd-BZWGh78VJYZrHSBGyn9VH-xEPrzs2/view?usp=drive_link",
      "https://drive.google.com/file/d/1S6iK1nTXwhxFObz7MoCzQo_0yMy6v5Vw/view?usp=drive_link",
      "https://drive.google.com/file/d/1j-d0KtQWFscnD-vaaxfg7X-X98spT3GO/view?usp=drive_link",
      "https://drive.google.com/file/d/117qocDFqA1QGA9Ha4aL5yfsjo1YS9j1K/view?usp=drive_link"
    ]
  },
  {
    link: "https://www.instagram.com/p/DSMEH2QkWg2/?igsh=MWk2MjQyOTY5YnhmcQ==",
    images: [
      "https://drive.google.com/file/d/1l5oq2NNpZSeV8rv7PB-NMpSD3ZJH28BC/view?usp=drive_link",
      "https://drive.google.com/file/d/1h74dRZcJsDWav0tDeE1gMBEhtTKdfOnx/view?usp=drive_link",
      "https://drive.google.com/file/d/1hSA8L9QDSCRqzv8T4S4jRjfv1yJEJUA-/view?usp=drive_link",
      "https://drive.google.com/file/d/1BqObUK9ktWqJa6iYCfoJz9InnVOMeRpf/view?usp=drive_link"
    ]
  }
];

const PORTFOLIO_CATEGORIES = [
  { id: 'banner', label: 'Banner Design', count: 25, aspect: 'aspect-video' },
  { id: 'wedding', label: 'Wedding Card', count: 2, aspect: 'aspect-video' }, 
  { id: 'book', label: 'Book Cover', count: 6, aspect: 'aspect-video' },
  { id: 'calendar', label: 'Calendar', count: 2, aspect: 'aspect-[4/5]' },
  { id: 'mockup', label: 'Mockup', count: 4, aspect: 'aspect-square' }, 
  { id: 'nametag', label: 'Name Tag', count: 1, aspect: 'aspect-[3/4]' },
  { id: 'poster', label: 'Poster', count: 6, aspect: 'aspect-[3/4]' },
  { id: 'sticker', label: 'Sticker', count: 2, aspect: 'aspect-square' }, 
];

/* --- COMPONENTS --- */

const StarBackground = () => {
  const stars = React.useMemo(() => Array.from({ length: 40 }).map((_, i) => ({
    id: i,
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    size: Math.random() * 2 + 1,
    duration: Math.random() * 3 + 2,
    delay: Math.random() * 2,
  })), []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      <div className="absolute inset-0 bg-black" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20" />
      <div className="absolute top-0 left-0 right-0 h-[500px] bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-red-900/30 via-transparent to-transparent" />
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute bg-white rounded-full shadow-[0_0_2px_#fff]"
          style={{ top: star.top, left: star.left, width: star.size, height: star.size }}
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{ duration: star.duration, repeat: Infinity, delay: star.delay, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
};

const ProfileSlideshow = ({ images }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="relative w-64 h-64 md:w-72 md:h-72">
      <div className="absolute inset-0 bg-red-600 rounded-2xl rotate-6 opacity-20 blur-lg animate-pulse"></div>
      <div className="relative w-full h-full rounded-2xl border-2 border-zinc-800 shadow-2xl z-10 overflow-hidden bg-zinc-900">
        <AnimatePresence mode='wait'>
          <motion.img 
            key={index}
            src={images[index]} 
            alt="Profile" 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full object-cover"
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.target.onerror = null; 
              e.target.src = getPlaceholder("Profile Img", 400, 400); 
            }}
          />
        </AnimatePresence>
        {images.length > 1 && (
          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2 z-20">
            {images.map((_, i) => (
              <div 
                key={i}
                className={`w-1.5 h-1.5 rounded-full transition-all ${i === index ? 'bg-red-500 w-4' : 'bg-white/50'}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const TypingEffect = ({ text, typingSpeed = 100, deletingSpeed = 50, pauseDuration = 2000 }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout;
    if (isDeleting) {
      if (displayedText.length > 0) {
        timeout = setTimeout(() => setDisplayedText(text.slice(0, displayedText.length - 1)), deletingSpeed);
      } else {
        timeout = setTimeout(() => setIsDeleting(false), 500);
      }
    } else {
      if (displayedText.length < text.length) {
        timeout = setTimeout(() => setDisplayedText(text.slice(0, displayedText.length + 1)), typingSpeed);
      } else {
        timeout = setTimeout(() => setIsDeleting(true), pauseDuration);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, text, typingSpeed, deletingSpeed, pauseDuration]);

  return <span>{displayedText}</span>;
};

const Modal = ({ src, onClose }) => {
  if (!src) return null;
  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <button className="absolute top-4 right-4 text-white p-2 bg-white/10 rounded-full hover:bg-white/20 transition z-50">
        <X size={24} />
      </button>
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }} 
        animate={{ opacity: 1, scale: 1 }} 
        exit={{ opacity: 0 }}
        className="relative max-w-full max-h-[90vh]"
      >
        <img 
          src={src} 
          alt="Preview" 
          className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
          onClick={(e) => e.stopPropagation()} 
          referrerPolicy="no-referrer"
          onError={(e) => {
            e.target.onerror = null; 
            e.target.src = getPlaceholder("Image Error", 800, 600);
          }}
        />
      </motion.div>
    </div>
  );
};

const SectionTitle = ({ title, subtitle }) => (
  <div className="mb-12 text-center relative z-10">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="text-3xl md:text-4xl font-bold text-white mb-2"
    >
      {title}
    </motion.h2>
    <motion.div 
      initial={{ width: 0 }}
      whileInView={{ width: 60 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="h-1 bg-red-600 mx-auto rounded-full"
    />
    {subtitle && <p className="text-gray-400 mt-4 max-w-2xl mx-auto">{subtitle}</p>}
  </div>
);

const ImageCard = React.forwardRef(({ src, category, index, onClick, aspect = "aspect-video", className = "" }, ref) => (
  <motion.div 
    ref={ref}
    layout
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.9 }}
    transition={{ duration: 0.3 }}
    className={`group relative overflow-hidden rounded-xl bg-zinc-900/80 backdrop-blur-sm border border-zinc-800 hover:border-red-900/50 cursor-pointer ${aspect} ${className}`}
    onClick={() => onClick(src)}
  >
    <img 
      src={src} 
      alt={`${category} ${index + 1}`} 
      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={(e) => {
        e.target.onerror = null; 
        e.target.src = getPlaceholder(`${category} ${index + 1}`);
      }}
    />
    <div className="absolute inset-0 bg-gradient-to-t from-red-950/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
      <span className="text-red-400 text-xs font-bold uppercase tracking-wider">{category}</span>
      <h3 className="text-white font-medium text-lg">Design #{index + 1}</h3>
    </div>
  </motion.div>
));

const CarouselCard = React.forwardRef(({ images, category, onClick, igLink }, ref) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (images.length <= 1 || isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length, isPaused]);

  const nextSlide = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <motion.div 
      ref={ref}
      layout
      className="group relative overflow-hidden rounded-xl bg-zinc-900/80 backdrop-blur-sm border border-zinc-800 cursor-pointer aspect-square md:aspect-[4/5]"
      onClick={() => onClick(images[currentIndex])}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="absolute top-3 right-3 z-10 bg-black/60 backdrop-blur-sm px-2 py-1 rounded text-xs text-white border border-white/10">
        {currentIndex + 1} / {images.length}
      </div>

      <div className="relative w-full h-full overflow-hidden">
        <AnimatePresence mode='popLayout'>
          <motion.img 
            key={currentIndex}
            src={images[currentIndex]} 
            alt="Slide"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="w-full h-full object-cover absolute inset-0"
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.target.onerror = null; 
              e.target.src = getPlaceholder(`Slide Error`);
            }}
          />
        </AnimatePresence>
      </div>
      
      {images.length > 1 && (
        <div className="absolute inset-0 flex items-center justify-between p-2 opacity-0 group-hover:opacity-100 transition-opacity z-20">
          <button onClick={prevSlide} className="p-1 bg-black/50 rounded-full text-white hover:bg-black/70 transition">
            <ChevronLeft size={20} />
          </button>
          <button onClick={nextSlide} className="p-1 bg-black/50 rounded-full text-white hover:bg-black/70 transition">
            <ChevronRight size={20} />
          </button>
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 pointer-events-none z-10">
        <h3 className="text-white font-medium">{category}</h3>
        <p className="text-gray-300 text-xs flex items-center gap-1">
          {igLink ? "Tap to view full • IG Linked" : "Click to expand"}
        </p>
      </div>
    </motion.div>
  );
});

export default function App() {
  const [activeTab, setActiveTab] = useState('banner');
  const [selectedImage, setSelectedImage] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const activeCategory = PORTFOLIO_CATEGORIES.find(c => c.id === activeTab);
  
  const rawUserImages = PORTFOLIO_IMAGES[activeTab] || [];
  const userImages = rawUserImages.map(convertDriveLink);
  
  const displayImages = userImages.length > 0 
    ? userImages.map((src, i) => ({ id: i, src }))
    : Array.from({ length: activeCategory.count }).map((_, i) => ({
        id: i,
        src: getPlaceholder(`${activeCategory.label} ${i + 1}`)
      }));

  const sajjadItems = SAJJAD_IMAGES.map(convertDriveLink);
  
  const bynStoreCollections = BYNSTORE_DATA.map(collection => ({
    ...collection,
    images: collection.images.map(convertDriveLink)
  }));
  
  const profileImages = PORTFOLIO_IMAGES.profile.map(convertDriveLink);

  return (
    <div className="min-h-screen bg-black text-slate-200 font-sans selection:bg-red-600 selection:text-white overflow-x-hidden relative">
      
      {/* GLOBAL STYLES FOR SCROLLBAR */}
      <style>{`
        html { scroll-behavior: smooth; }
        .elegant-scroll::-webkit-scrollbar { height: 6px; width: 6px; }
        .elegant-scroll::-webkit-scrollbar-track { background: rgba(39, 39, 42, 0.4); border-radius: 10px; }
        .elegant-scroll::-webkit-scrollbar-thumb { background: linear-gradient(90deg, #7f1d1d, #ef4444); border-radius: 10px; cursor: pointer; }
        .elegant-scroll::-webkit-scrollbar-thumb:hover { background: #ef4444; box-shadow: 0 0 10px rgba(239, 68, 68, 0.5); }
        .elegant-scroll { scrollbar-width: thin; scrollbar-color: #ef4444 rgba(39, 39, 42, 0.4); }
      `}</style>

      <StarBackground />

      {/* --- NAVBAR --- */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-white tracking-tighter flex items-center gap-1">
            BINTANG RSS<span className="text-red-600 text-2xl">.</span>
          </h1>
          
          <div className="hidden md:flex space-x-8 text-sm font-medium">
            {['Home', 'About', 'Portfolio', 'Freelance', 'Store', 'Contact'].map((item) => (
               <a 
                 key={item}
                 href={`#${item.toLowerCase()}`} 
                 className="hover:text-red-500 transition relative group"
               >
                 {item}
                 <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-500 transition-all group-hover:w-full"></span>
               </a>
            ))}
          </div>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white p-2">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        
        {isMenuOpen && (
          <div className="md:hidden bg-zinc-950 border-b border-zinc-800 p-4 space-y-4 shadow-2xl">
             {['Home', 'About', 'Portfolio', 'Freelance', 'Store', 'Contact'].map((item) => (
               <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                onClick={() => setIsMenuOpen(false)}
                className="block text-gray-300 hover:text-white hover:bg-red-900/20 px-4 py-3 rounded-lg transition"
               >
                 {item}
               </a>
             ))}
          </div>
        )}
      </nav>

      {/* --- HERO SECTION --- */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden pt-16">
        <div className="container mx-auto px-6 text-center z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-red-400 uppercase bg-red-950/30 rounded-full border border-red-500/20 backdrop-blur-sm">
              Creative Portfolio
            </span>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight leading-tight">
              Hi, I'm <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-red-400 to-orange-400">
                <TypingEffect 
                  text="Bintang Ramadhan Surya Syahputra" 
                  typingSpeed={100} 
                  deletingSpeed={50} 
                  pauseDuration={3000} 
                />
                <span className="animate-pulse text-red-500">|</span>
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10">
              {PERSONAL_INFO.role}. <br/>
              Professional freelancer with expertise in content strategy, visual design, and business administration | Based in Depok, Indonesia.
            </p>
            
            <div className="flex flex-col md:flex-row justify-center gap-4">
              <a 
                href="#about"
                className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white rounded-full font-medium transition-all shadow-lg shadow-red-600/25 flex items-center justify-center gap-2 relative z-10"
              >
                Read Summary <ChevronRight size={18} />
              </a>
              <a 
                href="#portfolio"
                className="px-8 py-3 bg-transparent border border-zinc-700 hover:border-red-500 hover:text-red-400 text-white rounded-full font-medium transition-all relative z-10"
              >
                View Works
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- ABOUT / CV SECTION --- */}
      <section id="about" className="py-24 relative">
        <div className="container mx-auto px-6 relative z-10">
          <SectionTitle title="Resume & Skills" />

          {/* Profile & Summary Section */}
          <div className="flex flex-col md:flex-row items-center gap-10 mb-16">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="w-full md:w-1/3 flex justify-center"
            >
              <ProfileSlideshow images={profileImages} />
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-full md:w-2/3"
            >
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="text-red-500">
                  <User size={28} />
                </span>
                Ringkasan Profesional
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed bg-zinc-900/50 backdrop-blur-sm p-6 rounded-xl border border-zinc-800 border-l-4 border-l-red-600">
                {PERSONAL_INFO.summary}
              </p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
            {/* Left: Experience */}
            <div>
              <h3 className="flex items-center gap-2 text-xl font-bold text-white mb-6">
                <Briefcase className="text-red-500" /> Experience
              </h3>
              <div className="space-y-8 pl-4 border-l-2 border-zinc-800">
                {EXPERIENCES.map((exp, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="relative pl-8 group"
                  >
                    <div className="absolute top-2 left-[-21px] w-4 h-4 rounded-full bg-black border-2 border-red-600 shadow-[0_0_10px_rgba(220,38,38,0.5)] group-hover:scale-125 transition-transform" />
                    <h4 className="text-lg font-bold text-white">{exp.role}</h4>
                    <p className="text-red-400 text-[11px] sm:text-xs font-medium mb-2 tracking-tight">{exp.company} | {exp.period}</p>
                    <ul className="text-gray-400 text-sm list-disc pl-4 space-y-1">
                      {exp.desc.map((d, i) => <li key={i}>{d}</li>)}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right: Edu & Skills */}
            <div className="space-y-12">
              <div>
                <h3 className="flex items-center gap-2 text-xl font-bold text-white mb-6">
                  <GraduationCap className="text-orange-500" /> Education
                </h3>
                <div className="space-y-4">
                  {EDUCATION.map((edu, idx) => (
                    <div key={idx} className="bg-zinc-900/50 backdrop-blur-sm p-6 rounded-2xl border border-zinc-800 hover:border-red-900/30 transition">
                      <h4 className="text-white font-bold">{edu.school}</h4>
                      <p className="text-gray-400 text-sm mt-1">{edu.major}</p>
                      <p className="text-gray-500 text-sm mt-2">{edu.period}</p>
                      {edu.desc && (
                        <div className="mt-2 flex flex-col items-start gap-2">
                          {edu.desc.map((item, i) => (
                            <p key={i} className="text-orange-400 text-xs font-semibold px-2 py-1 bg-orange-500/10 inline-block rounded">
                              {item}
                            </p>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="flex items-center gap-2 text-xl font-bold text-white mb-6">
                  <Layers className="text-red-500" /> Professional Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {SKILLS.map((skill, idx) => (
                    <span 
                      key={idx} 
                      className="px-4 py-2 bg-zinc-900/80 backdrop-blur-sm border border-zinc-800 hover:border-red-500/50 hover:text-red-200 text-gray-300 text-sm rounded-lg transition-all cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- MAIN PORTFOLIO SECTION (TABS) --- */}
      <section id="portfolio" className="py-24 relative bg-zinc-950/50">
        <div className="container mx-auto px-6 relative z-10">
          <SectionTitle title="Design Portfolio" subtitle="Koleksi karya desain profesional untuk berbagai kebutuhan." />

          <div className="flex overflow-x-auto pb-4 mb-8 gap-2 elegant-scroll justify-start md:justify-center px-2">
            {PORTFOLIO_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  activeTab === cat.id 
                    ? 'bg-red-600 text-white shadow-lg shadow-red-600/25' 
                    : 'bg-zinc-900/80 text-gray-400 hover:bg-zinc-800 hover:text-white border border-zinc-800 hover:border-red-900/50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <motion.div 
            layout
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            <AnimatePresence mode='popLayout'>
              {displayImages.map((item, index) => (
                <ImageCard 
                  key={`${activeTab}-${item.id}`} 
                  src={item.src} 
                  category={activeCategory.label}
                  index={index}
                  aspect={activeCategory.aspect}
                  onClick={setSelectedImage}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* --- FREELANCE SECTION (SAJJAD) --- */}
      <section id="freelance" className="py-24 border-t border-zinc-900 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-900/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">Sajjad Muslim Apparel</h2>
              <p className="text-red-400 font-medium">Freelance Editor & Designer</p>
            </div>
            <a href="https://www.instagram.com/sajjadmuslimapparel?igsh=aTM2cmhzNTBxY3A2" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-400 hover:text-red-400 transition mt-4 md:mt-0">
              <Instagram size={20} /> Visit Instagram
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {sajjadItems.map((src, i) => (
               <motion.div 
                 key={i}
                 initial={{ opacity: 0, scale: 0.9 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 transition={{ delay: i * 0.1 }}
                 className={`rounded-lg overflow-hidden cursor-pointer border border-zinc-800 hover:border-red-900/50 relative group ${i === 0 ? 'col-span-2 row-span-2 aspect-square md:aspect-auto' : 'aspect-square'}`}
                 onClick={() => setSelectedImage(src)}
               >
                 <img 
                    src={src} 
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500" 
                    alt="Sajjad Work" 
                    referrerPolicy="no-referrer"
                 />
                 <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <ExternalLink className="text-white" />
                 </div>
               </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- ENTREPRENEUR SECTION (BYNSTORE) --- */}
      <section id="store" className="py-24 relative bg-zinc-900/20">
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">BynStore ID</h2>
              <p className="text-orange-400 font-medium">Entrepreneur - iPhone Store</p>
            </div>
            <a href="https://www.instagram.com/bynstoreid?igsh=MTV2OTRvNXc5NW9laA==" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-400 hover:text-orange-400 transition mt-4 md:mt-0">
              <ShoppingBag size={20} /> Visit Store
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bynStoreCollections.map((item, index) => (
              <CarouselCard 
                key={index}
                images={item.images}
                igLink={item.link} 
                category={`Product Bundle #${index + 1}`} 
                onClick={setSelectedImage}
              />
            ))}
          </div>
        </div>
      </section>

      {/* --- FOOTER & CONTACT --- */}
      <footer id="contact" className="py-20 border-t border-zinc-900 relative">
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-3xl font-bold text-white mb-8">Let's Work Together</h2>
          <p className="text-gray-400 max-w-lg mx-auto mb-10">
            Saya siap membantu mengembangkan visual bisnis Anda. Hubungi saya melalui media sosial di bawah ini.
          </p>

          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <a href={PERSONAL_INFO.social.whatsapp} className="flex items-center gap-3 px-6 py-3 bg-green-900/20 text-green-500 rounded-full border border-green-900/40 hover:bg-green-600 hover:text-white transition group">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="20" 
                height="20" 
                viewBox="0 0 24 24" 
                fill="currentColor" 
                className="group-hover:animate-bounce"
              >
                <path d="M17.498 14.382c-.301-.15-1.767-.867-2.04-.966-.273-.101-.473-.15-.673.15-.197.295-.771.964-.944 1.162-.175.195-.349.21-.646.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg> WhatsApp
            </a>
            <a href={PERSONAL_INFO.social.instagram} className="flex items-center gap-3 px-6 py-3 bg-pink-900/20 text-pink-500 rounded-full border border-pink-900/40 hover:bg-pink-600 hover:text-white transition group">
              <Instagram size={20} className="group-hover:rotate-12 transition-transform" /> Instagram
            </a>
            <a href={PERSONAL_INFO.social.tiktok} className="flex items-center gap-3 px-6 py-3 bg-teal-900/20 text-teal-500 rounded-full border border-teal-900/40 hover:bg-teal-600 hover:text-white transition group">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="20" 
                height="20" 
                viewBox="0 0 24 24" 
                fill="currentColor" 
                className="group-hover:rotate-12 transition-transform"
              >
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
              </svg> TikTok
            </a>
            <a href={`mailto:${PERSONAL_INFO.email}`} className="flex items-center gap-3 px-6 py-3 bg-red-900/20 text-red-500 rounded-full border border-red-900/40 hover:bg-red-600 hover:text-white transition">
              <Mail size={20} /> Email
            </a>
          </div>

          <div className="pt-8 border-t border-zinc-900 text-gray-600 text-sm">
            &copy; {new Date().getFullYear()} Bintang Ramadhan Surya Syahputra. All rights reserved.
          </div>
        </div>
      </footer>

      {/* --- MODAL --- */}
      <AnimatePresence>
        {selectedImage && <Modal src={selectedImage} onClose={() => setSelectedImage(null)} />}
      </AnimatePresence>

    </div>
  );
}