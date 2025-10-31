/* ==========================================================
   Fuzzy Tahani - Versi Perbaikan (Optimized for fuzzybook)
   ========================================================== */

console.log("✅ app.js loaded - Fuzzy Tahani optimized version");

/* ---------- Load data dari database ---------- */
async function loadBooksFromDB(filters = {}) {
  const params = new URLSearchParams(filters);
  const res = await fetch(`php/getBooks.php?${params.toString()}`);
  if (!res.ok) throw new Error('Gagal memuat data dari database.');
  return res.json();
}

/* ---------- Membership Functions (lebih lembut & realistis) ---------- */
function tri(x, a, b, c) {
  if (x <= a || x >= c) return 0;
  if (x === b) return 1;
  if (x > a && x < b) return (x - a) / (b - a);
  return (c - x) / (c - b);
}
function trap(x, a, b, c, d) {
  if (x <= a || x >= d) return 0;
  if (x >= b && x <= c) return 1;
  if (x > a && x < b) return (x - a) / (b - a);
  return (d - x) / (d - c);
}

const MFs = {
  year: {
    old:     x => trap(x, 1900, 1900, 1980, 2000),
    mid:     x => tri(x, 1990, 2005, 2020),
    recent:  x => trap(x, 2015, 2020, 2025, 2025)
  },
  pages: {
    short:   x => trap(x, 1, 1, 300, 500),
    medium:  x => tri(x, 300, 550, 800),
    long:    x => trap(x, 700, 1000, 2000, 2000)
  },
  rating: {
    low:     x => trap(x, 0, 0, 2, 3),
    medium:  x => tri(x, 1.5, 3, 4),
    high:    x => trap(x, 3.2, 4, 5, 5)
  },
  popularity: {
    low:     x => trap(x, 1, 1, 500, 1000),
    medium:  x => tri(x, 800, 2500, 5000),
    high:    x => trap(x, 1000, 5000, 30000, 30000)
  }
};


/* ---------- Evaluasi Fuzzy Tahani (lebih smooth) ---------- */
function evaluateTahani(book, prefer) {
  const degYear = MFs.year[prefer.year]?.(Number(book.year)) ?? 0;
  const degPages = MFs.pages[prefer.pages]?.(Number(book.pages)) ?? 0;
  const degRating = MFs.rating[prefer.rating]?.(Number(book.rating)) ?? 0;
  const degPop = MFs.popularity[prefer.popularity]?.(Number(book.popularity)) ?? 0;

  // 🔹 gunakan geometric mean agar hasil tidak ekstrem (lebih lembut)
  const fire = Math.pow(degYear * degPages * degRating * degPop, 1 / 4);

  return { 
    fire, 
    degs: { year: degYear, pages: degPages, rating: degRating, popularity: degPop } 
  };
}

/* ---------- Session Storage ---------- */
function saveToSession(key, value) {
  sessionStorage.setItem(key, JSON.stringify(value));
}
function loadFromSession(key) {
  const v = sessionStorage.getItem(key);
  return v ? JSON.parse(v) : null;
}

/* ---------- Normalisasi hasil fuzzy ---------- */
function normalizeScores(list) {
  return list.map(l => ({
    ...l,
    score: Number(l.fire.toFixed(4)) // skor langsung dari nilai fuzzy, tidak dinormalisasi
  }));
}


/* ---------- Ekspor ke window ---------- */
window.app = { 
  loadBooksFromDB, 
  evaluateTahani, 
  saveToSession, 
  loadFromSession, 
  MFs, 
  normalizeScores 
};
