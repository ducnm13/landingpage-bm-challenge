/* =========================================================
   BẢO MINH × CHALLENGE TO CHANCE — TẾT 2027
   App logic: filters, product modal, cart, petals, parallax
   ========================================================= */
(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const money = (n) => Number(n).toLocaleString('vi-VN');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------------------------------------------------------
     01. PRODUCT DATA
     --------------------------------------------------------- */
  const PRODUCTS = [
    {
      id: 'gold-12',
      name: 'Café Quán Gold 3in1',
      sub: 'Hộp 12 gói',
      line: 'gold', lineLabel: 'Café Quán Gold',
      pack: 'box', type: 'coffee',
      spec: 'Hộp 12 gói · 288g',
      weight: '288g (12 gói × 24g)',
      price: 129000, oldPrice: 155000,
      tags: ['bestseller', 'deal'],
      rating: 4.9, reviews: 214, order: 1,
      image: 'assets/img/pack-quan-gold-12.png',
      fallback: 'assets/img/quan-gold-12.png',
      notes: ['Đậm vị cà phê', 'Thơm nồng', 'Ngọt vừa'],
      desc: 'Vị cà phê sữa đá đậm đà, hậu vị êm và thơm nồng từ 100% Robusta & Arabica tuyển chọn. Công thức 3in1 tiện lợi — pha ly nào chuẩn ly đó, đậm chất “cà phê quán”.',
      ingredients: 'Đường, kem bột (sữa), cà phê hòa tan (Robusta & Arabica), maltodextrin, chất ổn định. Có chứa sữa.',
      usage: 'Cho 1 gói vào ly, thêm 75ml nước sôi, khuấy đều. Dùng nóng hoặc thêm đá để thưởng thức phiên bản cà phê sữa đá.',
      storage: 'Bảo quản nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp. Sử dụng trong vòng 30 ngày sau khi mở hộp.'
    },
    {
      id: 'gold-18',
      name: 'Café Quán Gold 3in1',
      sub: 'Túi 18 gói',
      line: 'gold', lineLabel: 'Café Quán Gold',
      pack: 'bag', type: 'coffee',
      spec: 'Túi 18 gói · 482g',
      weight: '482g (18 gói × 24g)',
      price: 179000, oldPrice: 215000,
      tags: ['bestseller', 'deal'],
      rating: 4.9, reviews: 168, order: 2,
      image: 'assets/img/pack-quan-gold-18.png',
      fallback: 'assets/img/quan-gold-18.png',
      notes: ['Tiện lợi', 'Đậm đà', 'Pha đá'],
      desc: 'Túi 18 gói tiết kiệm cho cả gia đình. Giữ trọn vị cà phê sữa đá đậm đà, thơm nồng của Quán Gold — mở ra là thấy hương quán cà phê quen thuộc.',
      ingredients: 'Đường, kem bột (sữa), cà phê hòa tan (Robusta & Arabica), maltodextrin, chất ổn định. Có chứa sữa.',
      usage: 'Cho 1 gói vào ly, thêm 75ml nước sôi, khuấy đều. Thêm đá tùy khẩu vị.',
      storage: 'Bảo quản nơi khô ráo, thoáng mát. Đóng kín miệng túi sau khi lấy gói.'
    },
    {
      id: 'gold-36',
      name: 'Café Quán Gold 3in1',
      sub: 'Túi 36 gói',
      line: 'gold', lineLabel: 'Café Quán Gold',
      pack: 'bag', type: 'coffee',
      spec: 'Túi 36 gói · 864g',
      weight: '864g (36 gói × 24g)',
      price: 329000, oldPrice: 398000,
      tags: ['bestseller', 'deal'],
      rating: 4.8, reviews: 132, order: 3,
      image: 'assets/img/pack-quan-gold-36.png',
      fallback: 'assets/img/quan-gold-36.png',
      notes: ['Gia đình', 'Tiết kiệm', 'Đậm vị'],
      desc: 'Phiên bản túi lớn 36 gói dành cho gia đình, văn phòng hoặc đặt sẵn cho những ngày Tết đông khách. Một túi, đủ vị cho cả mùa xuân.',
      ingredients: 'Đường, kem bột (sữa), cà phê hòa tan (Robusta & Arabica), maltodextrin, chất ổn định. Có chứa sữa.',
      usage: '1 gói + 75ml nước sôi. Khuấy đều, thêm đá nếu thích.',
      storage: 'Bảo quản nơi khô ráo, thoáng mát. Sử dụng tốt nhất trong 12 tháng kể từ ngày sản xuất.'
    },
    {
      id: 'cop-18',
      name: 'Cà phê COP28 3in1',
      sub: 'Hộp 18 gói',
      line: 'cop28', lineLabel: 'Cà phê COP28',
      pack: 'box', type: 'coffee',
      spec: 'Hộp 18 gói · 306g',
      weight: '306g (18 gói × 17g)',
      price: 119000, oldPrice: 145000,
      tags: ['bestseller', 'deal'],
      rating: 4.8, reviews: 186, order: 4,
      image: 'assets/img/pack-cop28-18.png',
      fallback: 'assets/img/cop28-18.png',
      notes: ['Đậm sánh', 'Thơm cà phê', 'Dễ pha'],
      desc: 'Đậm sánh đúng điệu cà phê sữa Việt. COP28 3in1 cân bằng vị đậm của cà phê và độ ngọt êm của sữa — lựa chọn quen thuộc cho mỗi sáng.',
      ingredients: 'Đường, kem bột (sữa), cà phê hòa tan, maltodextrin, chất ổn định. Có chứa sữa.',
      usage: 'Cho 1 gói vào ly, thêm 70–80ml nước sôi, khuấy đều. Thêm đá để uống lạnh.',
      storage: 'Nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp.'
    },
    {
      id: 'cop-20',
      name: 'Cà phê COP28 3in1',
      sub: 'Túi 20 gói',
      line: 'cop28', lineLabel: 'Cà phê COP28',
      pack: 'bag', type: 'coffee',
      spec: 'Túi 20 gói · 340g',
      weight: '340g (20 gói × 17g)',
      price: 129000, oldPrice: 159000,
      tags: ['deal'],
      rating: 4.7, reviews: 94, order: 5,
      image: 'assets/img/pack-cop28-20.png',
      fallback: 'assets/img/cop28-20.png',
      notes: ['Tiện lợi', 'Đậm sánh'],
      desc: 'Túi 20 gói gọn nhẹ, dễ mang theo về quê ăn Tết hoặc để sẵn ở văn phòng. Vị cà phê sữa đậm sánh, pha nhanh trong 1 phút.',
      ingredients: 'Đường, kem bột (sữa), cà phê hòa tan, maltodextrin, chất ổn định. Có chứa sữa.',
      usage: '1 gói + 70–80ml nước sôi. Khuấy đều và thưởng thức.',
      storage: 'Bảo quản nơi khô ráo, đóng kín sau khi mở.'
    },
    {
      id: 'cop-21',
      name: 'Cà phê COP28 3in1',
      sub: 'Hộp 21 gói',
      line: 'cop28', lineLabel: 'Cà phê COP28',
      pack: 'box', type: 'coffee',
      spec: 'Hộp 21 gói · 300g',
      weight: '300g (21 gói × 14,3g)',
      price: 139000, oldPrice: 169000,
      tags: ['deal'],
      rating: 4.8, reviews: 117, order: 6,
      image: 'assets/img/pack-cop28-21.png',
      fallback: 'assets/img/cop28-21.png',
      notes: ['Đậm sánh', 'Hộp quà', 'Dễ pha'],
      desc: 'Hộp 21 gói với thiết kế xanh đỏ nổi bật — vừa đủ cho một tuần cà phê, vừa đẹp để bày biện hoặc gửi tặng. Vị đậm sánh đặc trưng COP28.',
      ingredients: 'Đường, kem bột (sữa), cà phê hòa tan, maltodextrin, chất ổn định. Có chứa sữa.',
      usage: '1 gói + 70–80ml nước sôi, khuấy đều. Dùng nóng hoặc lạnh.',
      storage: 'Bảo quản nơi khô ráo, thoáng mát.'
    },
    {
      id: 'cop-50',
      name: 'Cà phê COP28 3in1',
      sub: 'Túi 50 gói',
      line: 'cop28', lineLabel: 'Cà phê COP28',
      pack: 'bag', type: 'coffee',
      spec: 'Túi 50 gói · 850g',
      weight: '850g (50 gói × 17g)',
      price: 299000, oldPrice: 359000,
      tags: ['deal'],
      rating: 4.8, reviews: 76, order: 7,
      image: 'assets/img/pack-cop28-50.png',
      fallback: 'assets/img/cop28-50.png',
      notes: ['Tiết kiệm', 'Văn phòng', 'Đậm sánh'],
      desc: 'Túi 50 gói — lựa chọn tiết kiệm cho gia đình đông người, quán nhỏ hoặc phòng trà văn phòng. Mỗi ngày một ly COP28, đậm sánh như quán quen.',
      ingredients: 'Đường, kem bột (sữa), cà phê hòa tan, maltodextrin, chất ổn định. Có chứa sữa.',
      usage: '1 gói + 70–80ml nước sôi, khuấy đều.',
      storage: 'Nơi khô ráo, thoáng mát. Đóng kín sau khi sử dụng.'
    },
    {
      id: 'matcha-12',
      name: 'Matcha Legacy Hòa Tan',
      sub: 'Hộp 12 gói',
      line: 'legacy', lineLabel: 'Bảo Minh Legacy',
      pack: 'box', type: 'powder',
      spec: 'Hộp 12 gói · 204g',
      weight: '204g (12 gói × 17g)',
      price: 165000, oldPrice: 195000,
      tags: ['new', 'vegan'],
      rating: 4.9, reviews: 89, order: 8,
      image: 'assets/img/pack-legacy-matcha.png',
      fallback: 'assets/img/legacy-matcha.png',
      notes: ['Thuần chay', 'Thơm dịu', 'Trà xanh'],
      desc: 'Matcha hòa tan thơm dịu, hậu vị thanh mát, thuần chay 100%. Sắc xanh non của mùa xuân trong từng gói — nhẹ nhàng để bắt đầu một ngày Tết an yên.',
      ingredients: 'Đường, bột matcha, kem bột thực vật, maltodextrin, chất ổn định. Thuần chay 100%.',
      usage: 'Cho 1 gói vào 80ml nước nóng (70–80°C), khuấy đều. Thêm đá hoặc sữa hạt tùy thích.',
      storage: 'Bảo quản nơi khô ráo, mát, tránh ánh nắng. Dùng tốt nhất trong 12 tháng.'
    },
    {
      id: 'cacao-12',
      name: 'Cacao Milk Legacy',
      sub: 'Hộp 12 gói',
      line: 'legacy', lineLabel: 'Bảo Minh Legacy',
      pack: 'box', type: 'powder',
      spec: 'Hộp 12 gói · 288g',
      weight: '288g (12 gói × 24g)',
      price: 165000, oldPrice: 195000,
      tags: ['new', 'vegan'],
      rating: 4.8, reviews: 102, order: 9,
      image: 'assets/img/pack-legacy-cacao.png',
      fallback: 'assets/img/legacy-cacao.png',
      notes: ['Thuần chay', 'Ngọt êm', 'Cacao đậm'],
      desc: 'Cacao Milk hòa tan với vị cacao đậm, ngọt êm và thơm béo từ nguyên liệu thực vật. Món uống ấm áp cho những ngày Tết sum vầy — dùng được cho cả người ăn chay.',
      ingredients: 'Đường, bột cacao, kem bột thực vật, maltodextrin, chất ổn định. Thuần chay 100%.',
      usage: 'Cho 1 gói vào 80ml nước nóng, khuấy đều. Có thể dùng với sữa hạt để tăng độ béo.',
      storage: 'Bảo quản nơi khô ráo, thoáng mát. Sử dụng trong 12 tháng kể từ NSX.'
    },
    {
      id: 'gift-thinh-vuong',
      name: 'Hộp quà Thịnh Vượng',
      sub: 'Bộ quà Tết 2027',
      line: 'gift', lineLabel: 'Bộ quà Tết 2027',
      pack: 'box', type: 'coffee',
      spec: '3 hộp + 10 phong lì xì + thiệp',
      weight: '3 hộp sản phẩm · 10 phong lì xì',
      price: 489000, oldPrice: 705000,
      tags: ['bestseller', 'deal'],
      rating: 5, reviews: 86, order: 0,
      image: 'assets/img/pack-quan-gold-18.png',
      fallback: 'assets/img/quan-gold-18.png',
      isGift: true,
      notes: ['Quán Gold 18 gói', 'Matcha Legacy', 'Cacao Legacy', '10 lì xì'],
      desc: 'Hộp quà Thịnh Vượng 2027 gồm Café Quán Gold 3in1 túi 18 gói, Matcha Legacy hộp 12 gói, Cacao Milk Legacy hộp 12 gói, bộ 10 phong bao lì xì Bảo Minh và thiệp chúc Tết. Thiết kế đỏ son — dấu triện vàng, cành mai nở rộ, chuẩn nhận diện Tết 2027.',
      ingredients: 'Xem thành phần trên từng sản phẩm đi kèm trong hộp quà.',
      usage: 'Mở hộp, dùng trực tiếp từng sản phẩm. Bộ lì xì và thiệp đi kèm để trao tặng.',
      storage: 'Bảo quản nơi khô ráo, thoáng mát. Tránh ánh nắng trực tiếp.'
    }
  ];

  const products = PRODUCTS;
  const byId = new Map(products.map((p) => [p.id, p]));
  const getProduct = (id) => byId.get(id);
  const gridProducts = products.filter((p) => p.line !== 'gift');

  const BADGES = {
    bestseller: { label: 'Bán chạy', cls: 'badge--red' },
    new: { label: 'Mới ra mắt', cls: 'badge--gold' },
    vegan: { label: 'Vegan', cls: 'badge--green' },
    deal: { label: 'Ưu đãi Tết', cls: 'badge--outline' }
  };
  const BADGE_ORDER = ['new', 'bestseller', 'vegan', 'deal'];

  /* ---------------------------------------------------------
     02. HELPERS
     --------------------------------------------------------- */
  const normalize = (s) =>
    String(s)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

  const starsHTML = () =>
    '<span class="stars" aria-hidden="true">' +
    Array.from({ length: 5 }, () => '<svg class="i"><use href="#i-star"/></svg>').join('') +
    '</span>';

  const badgesHTML = (p, limit = 2) =>
    BADGE_ORDER.filter((t) => p.tags.includes(t))
      .slice(0, limit)
      .map((t) => `<span class="badge ${BADGES[t].cls}">${BADGES[t].label}</span>`)
      .join('');

  const saveAmount = (p) => (p.oldPrice ? p.oldPrice - p.price : 0);
  const fallbackAttr = (p) => (p.fallback ? ` onerror="this.onerror=null;this.src='${p.fallback}'"` : '');

  const toast = (message, type = 'success', duration = 3800) => {
    const stack = $('#toastStack');
    if (!stack) return;
    const el = document.createElement('div');
    el.className = `toast${type === 'error' ? ' toast--error' : ''}`;
    el.innerHTML = `<span class="toast-icon"><svg class="i"><use href="#${type === 'error' ? 'i-close' : 'i-check'}"/></svg></span><span>${message}</span>`;
    stack.appendChild(el);
    window.setTimeout(() => {
      el.classList.add('is-out');
      window.setTimeout(() => el.remove(), 380);
    }, duration);
  };

  /* ---------------------------------------------------------
     03. PETALS CANVAS
     --------------------------------------------------------- */
  (function petals() {
    const canvas = $('#petalCanvas');
    if (!canvas || reduceMotion) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W = 0, H = 0, dpr = 1, raf = 0, last = 0;
    const COLORS = ['#f8d372', '#f2bd4b', '#ffe6a8', '#eab642', '#f9dd93'];
    let list = [];

    const reset = (p, initial) => {
      p.x = Math.random() * W;
      p.y = initial ? Math.random() * H : -40 - Math.random() * 80;
      p.s = 5 + Math.random() * 8;
      p.vy = 0.35 + Math.random() * 0.75;
      p.vx = (Math.random() - 0.5) * 0.35;
      p.angle = Math.random() * Math.PI * 2;
      p.spin = (Math.random() - 0.5) * 0.025;
      p.sway = 0.4 + Math.random() * 1.2;
      p.phase = Math.random() * Math.PI * 2;
      p.opacity = 0.45 + Math.random() * 0.45;
      p.color = COLORS[(Math.random() * COLORS.length) | 0];
      p.blossom = Math.random() < 0.13;
    };

    const make = (initial) => {
      const p = {};
      reset(p, initial);
      return p;
    };

    const resize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = W < 640 ? 15 : W < 1024 ? 24 : 34;
      list = Array.from({ length: count }, () => make(true));
    };

    const drawBlossom = (p) => {
      ctx.fillStyle = p.color;
      for (let i = 0; i < 5; i += 1) {
        ctx.rotate((Math.PI * 2) / 5);
        ctx.beginPath();
        ctx.ellipse(0, -p.s * 0.52, p.s * 0.34, p.s * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#c9872b';
      ctx.beginPath();
      ctx.arc(0, 0, p.s * 0.22, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawPetal = (p) => {
      const g = ctx.createLinearGradient(0, -p.s, 0, p.s);
      g.addColorStop(0, p.color);
      g.addColorStop(1, '#e2a62f');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(0, -p.s);
      ctx.bezierCurveTo(p.s * 0.9, -p.s * 0.52, p.s * 0.58, p.s * 0.58, 0, p.s * 0.92);
      ctx.bezierCurveTo(-p.s * 0.58, p.s * 0.58, -p.s * 0.9, -p.s * 0.52, 0, -p.s);
      ctx.fill();
      ctx.strokeStyle = 'rgba(150, 95, 10, .18)';
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      ctx.moveTo(0, -p.s * 0.75);
      ctx.quadraticCurveTo(p.s * 0.12, 0, 0, p.s * 0.65);
      ctx.stroke();
    };

    const frame = (t) => {
      raf = requestAnimationFrame(frame);
      if (document.hidden) return;
      const dt = Math.min((t - last) / 16.667 || 1, 2.4);
      last = t;
      ctx.clearRect(0, 0, W, H);

      for (const p of list) {
        p.phase += 0.012 * dt;
        p.y += p.vy * dt;
        p.x += (p.vx + Math.sin(p.phase) * p.sway * 0.3) * dt;
        p.angle += p.spin * dt;

        if (p.y > H + 50 || p.x < -70 || p.x > W + 70) reset(p, false);

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.globalAlpha = p.opacity;
        if (p.blossom) drawBlossom(p);
        else drawPetal(p);
        ctx.restore();
      }
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    raf = requestAnimationFrame(frame);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) last = performance.now();
    });
  })();

  /* ---------------------------------------------------------
     04. FILTERS / PRODUCT GRID
     --------------------------------------------------------- */
  const state = {
    line: 'all',
    pack: 'all',
    type: 'all',
    tags: new Set(),
    q: '',
    sort: 'featured'
  };

  const grid = $('#productGrid');
  const emptyState = $('#emptyState');
  const resultCount = $('#resultCount');
  const resetBtn = $('#resetFilters');
  const searchInput = $('#productSearch');
  const searchClear = $('#searchClear');

  const isFiltering = () =>
    state.line !== 'all' ||
    state.pack !== 'all' ||
    state.type !== 'all' ||
    state.tags.size > 0 ||
    state.q.trim() !== '';

  const matches = (p) => {
    if (state.line !== 'all' && p.line !== state.line) return false;
    if (state.pack !== 'all' && p.pack !== state.pack) return false;
    if (state.type !== 'all' && p.type !== state.type) return false;
    if (state.tags.size) {
      const tags = Array.from(state.tags);
      if (!tags.some((t) => p.tags.includes(t))) return false;
    }
    if (state.q.trim()) {
      const q = normalize(state.q);
      const hay = normalize(
        [p.name, p.sub, p.lineLabel, p.notes.join(' '), p.desc, p.spec].join(' ')
      );
      if (!hay.includes(q)) return false;
    }
    return true;
  };

  const sorted = (list) => {
    const arr = list.slice();
    switch (state.sort) {
      case 'price-asc': arr.sort((a, b) => a.price - b.price); break;
      case 'price-desc': arr.sort((a, b) => b.price - a.price); break;
      case 'name': arr.sort((a, b) => a.name.localeCompare(b.name, 'vi')); break;
      case 'rating': arr.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews); break;
      default: arr.sort((a, b) => a.order - b.order);
    }
    return arr;
  };

  const wishlist = new Set();
  try {
    JSON.parse(localStorage.getItem('bm-wishlist') || '[]').forEach((id) => wishlist.add(id));
  } catch (e) { /* ignore */ }

  const persistWishlist = () => {
    try { localStorage.setItem('bm-wishlist', JSON.stringify(Array.from(wishlist))); } catch (e) { /* ignore */ }
  };

  const cardHTML = (p, i) => {
    const price = money(p.price);
    return `
      <article class="product-card" data-id="${p.id}" style="animation-delay:${Math.min(i * 55, 300)}ms">
        <div class="product-card-inner">
          <div class="product-media">
            <div class="card-badges">${badgesHTML(p)}</div>
            <button class="wish-btn${wishlist.has(p.id) ? ' is-active' : ''}" type="button"
              data-wish="${p.id}" aria-label="Yêu thích ${p.name} ${p.sub}" aria-pressed="${wishlist.has(p.id)}">
              <svg class="i"><use href="#i-heart"/></svg>
            </button>
            <img src="${p.image}" alt="${p.name} — ${p.sub} (${p.spec})" style="--zoom:${p.zoom || 1}"${fallbackAttr(p)} loading="${i < 3 ? 'eager' : 'lazy'}" decoding="async">
            <button class="quick-btn" type="button" data-detail="${p.id}">
              <svg class="i"><use href="#i-search"/></svg> Xem chi tiết
            </button>
          </div>
          <div class="product-body">
            <span class="product-line">${p.lineLabel}</span>
            <h3 class="product-name"><button type="button" data-detail="${p.id}">${p.name}</button></h3>
            <p class="product-spec">${p.spec}</p>
            <div class="product-notes">${p.notes.slice(0, 3).map((n) => `<span>${n}</span>`).join('')}</div>
            <div class="product-rating">
              ${starsHTML()}
              <b>${p.rating.toFixed(1)}</b>
              <span>(${p.reviews} đánh giá)</span>
            </div>
            <div class="product-bottom">
              <div class="product-price">
                <span class="price-now">${price}<sup>₫</sup></span>
                ${p.oldPrice ? `<span class="price-old">${money(p.oldPrice)}₫</span>` : ''}
              </div>
              <button class="add-btn" type="button" data-add="${p.id}" aria-label="Thêm ${p.name} ${p.sub} vào giỏ hàng">
                <svg class="i"><use href="#i-plus"/></svg>
              </button>
            </div>
          </div>
        </div>
      </article>`;
  };

  const renderProducts = () => {
    const list = sorted(gridProducts.filter(matches));
    if (grid) {
      grid.innerHTML = list.map(cardHTML).join('');
    }
    if (emptyState) emptyState.hidden = list.length !== 0;
    if (resultCount) {
      resultCount.innerHTML = list.length
        ? `Đang hiển thị <strong>${list.length}</strong> sản phẩm${isFiltering() ? ' phù hợp' : ' Tết 2027'}`
        : 'Không có sản phẩm nào phù hợp bộ lọc';
    }
    if (resetBtn) resetBtn.hidden = !isFiltering();
    if (searchClear) searchClear.hidden = state.q.trim() === '';
  };

  const syncChips = () => {
    $$('.chip', $('#lineFilters')).forEach((c) => {
      const on = c.dataset.value === state.line;
      c.classList.toggle('is-active', on);
      c.setAttribute('aria-pressed', String(on));
    });
    $$('.chip', $('#packFilters')).forEach((c) => {
      const on = c.dataset.value === state.pack;
      c.classList.toggle('is-active', on);
      c.setAttribute('aria-pressed', String(on));
    });
    $$('.chip', $('#typeFilters')).forEach((c) => {
      const on = c.dataset.value === state.type;
      c.classList.toggle('is-active', on);
      c.setAttribute('aria-pressed', String(on));
    });
    $$('.chip', $('#tagFilters')).forEach((c) => {
      const on = state.tags.has(c.dataset.value);
      c.classList.toggle('is-active', on);
      c.setAttribute('aria-pressed', String(on));
    });
  };

  const applyFilter = (filter, value) => {
    if (filter === 'line') state.line = value;
    if (filter === 'pack') state.pack = value;
    if (filter === 'type') state.type = value;
    if (filter === 'tag') {
      if (state.tags.has(value)) state.tags.delete(value);
      else state.tags.add(value);
    }
    syncChips();
    renderProducts();
  };

  const resetAll = () => {
    state.line = 'all';
    state.pack = 'all';
    state.type = 'all';
    state.tags.clear();
    state.q = '';
    state.sort = 'featured';
    if (searchInput) searchInput.value = '';
    const sortSelect = $('#sortSelect');
    if (sortSelect) sortSelect.value = 'featured';
    syncChips();
    renderProducts();
  };

  $$('.chips').forEach((group) => {
    group.addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      applyFilter(chip.dataset.filter, chip.dataset.value);
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      state.q = searchInput.value;
      renderProducts();
    });
  }
  if (searchClear) {
    searchClear.addEventListener('click', () => {
      state.q = '';
      if (searchInput) { searchInput.value = ''; searchInput.focus(); }
      renderProducts();
    });
  }
  const sortSelect = $('#sortSelect');
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      state.sort = sortSelect.value;
      renderProducts();
    });
  }
  if (resetBtn) resetBtn.addEventListener('click', resetAll);
  const emptyReset = $('#emptyReset');
  if (emptyReset) emptyReset.addEventListener('click', resetAll);

  if (grid) {
    grid.addEventListener('click', (e) => {
      const wish = e.target.closest('[data-wish]');
      if (wish) {
        const id = wish.dataset.wish;
        const active = wishlist.has(id);
        if (active) wishlist.delete(id);
        else wishlist.add(id);
        persistWishlist();
        wish.classList.toggle('is-active', !active);
        wish.setAttribute('aria-pressed', String(!active));
        toast(active ? 'Đã bỏ khỏi danh sách yêu thích.' : 'Đã lưu món quà vào danh sách yêu thích.', 'success', 2400);
        return;
      }
      const pic = e.target.closest('.product-media img');
      if (pic) {
        const card = pic.closest('.product-card');
        if (card) openProduct(card.dataset.id);
      }
    });

    if (finePointer) {
      grid.addEventListener('pointermove', (e) => {
        const card = e.target.closest('.product-card-inner');
        if (!card) return;
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty('--ry', `${(px * 6).toFixed(2)}deg`);
        card.style.setProperty('--rx', `${(-py * 6).toFixed(2)}deg`);
      });
      grid.addEventListener('pointerout', (e) => {
        const card = e.target.closest('.product-card-inner');
        if (!card) return;
        if (e.relatedTarget && card.contains(e.relatedTarget)) return;
        card.style.setProperty('--ry', '0deg');
        card.style.setProperty('--rx', '0deg');
      });
    }
  }

  renderProducts();

  /* ---------------------------------------------------------
     05. CART
     --------------------------------------------------------- */
  const CART_KEY = 'bm-cart-v1';
  const FREE_SHIP = 500000;
  const SHIP_FEE = 30000;
  let cart = [];

  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    if (Array.isArray(saved)) {
      cart = saved
        .filter((i) => i && getProduct(i.id) && Number(i.qty) > 0)
        .map((i) => ({ id: i.id, qty: Math.min(99, Number(i.qty) || 1) }));
    }
  } catch (e) { /* ignore */ }

  const persistCart = () => {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) { /* ignore */ }
  };

  const cartCount = () => cart.reduce((s, i) => s + i.qty, 0);
  const cartSubtotal = () =>
    cart.reduce((s, i) => {
      const p = getProduct(i.id);
      return s + (p ? p.price * i.qty : 0);
    }, 0);

  const cartEls = {
    drawer: $('#cartDrawer'),
    items: $('#cartItems'),
    empty: $('#cartEmpty'),
    foot: $('#cartFoot'),
    count: $('#cartCount'),
    headCount: $('#cartHeadCount'),
    subtotal: $('#cartSubtotal'),
    ship: $('#cartShip'),
    total: $('#cartTotal'),
    shipText: $('#shipText'),
    shipProgress: $('#shipProgress')
  };

  const updateCartBadge = () => {
    const n = cartCount();
    if (cartEls.count) {
      cartEls.count.textContent = String(n);
      cartEls.count.hidden = n === 0;
      cartEls.count.classList.remove('bump');
      void cartEls.count.offsetWidth;
      cartEls.count.classList.add('bump');
    }
    if (cartEls.headCount) cartEls.headCount.textContent = `(${n})`;
  };

  const renderCart = () => {
    const entries = cart
      .map((i) => ({ ...i, p: getProduct(i.id) }))
      .filter((i) => i.p);
    const count = cartCount();
    const subtotal = cartSubtotal();
    const shipping = subtotal === 0 ? 0 : subtotal >= FREE_SHIP ? 0 : SHIP_FEE;
    const total = subtotal + shipping;

    if (cartEls.items) {
      cartEls.items.innerHTML = entries
        .map(({ id, qty, p }) => `
          <div class="cart-item" data-cart-id="${id}">
            <div class="cart-item-img"><img src="${p.image}" alt="${p.name}" style="--zoom:${p.zoom || 1}"${fallbackAttr(p)} loading="lazy"></div>
            <div>
              <p class="cart-item-name">${p.name}</p>
              <p class="cart-item-spec">${p.spec}</p>
              <p class="cart-item-price">${money(p.price)}₫</p>
              <div class="cart-qty">
                <button type="button" data-cart-dec="${id}" aria-label="Giảm số lượng ${p.name}"><svg class="i"><use href="#i-minus"/></svg></button>
                <span>${qty}</span>
                <button type="button" data-cart-inc="${id}" aria-label="Tăng số lượng ${p.name}"><svg class="i"><use href="#i-plus"/></svg></button>
              </div>
            </div>
            <button class="cart-item-remove" type="button" data-cart-remove="${id}" aria-label="Xóa ${p.name} khỏi giỏ">
              <svg class="i"><use href="#i-trash"/></svg>
            </button>
          </div>`)
        .join('');
    }

    if (cartEls.empty) cartEls.empty.classList.toggle('is-visible', count === 0);
    if (cartEls.foot) cartEls.foot.hidden = count === 0;
    if (cartEls.subtotal) cartEls.subtotal.textContent = `${money(subtotal)}₫`;
    if (cartEls.ship) cartEls.ship.textContent = count === 0 ? '—' : shipping === 0 ? 'Miễn phí' : `${money(shipping)}₫`;
    if (cartEls.total) cartEls.total.textContent = `${money(total)}₫`;

    if (cartEls.shipText) {
      const remaining = Math.max(FREE_SHIP - subtotal, 0);
      if (remaining === 0 && count > 0) {
        cartEls.shipText.classList.add('is-done');
        cartEls.shipText.innerHTML = '<strong>Đã đạt mức miễn phí vận chuyển.</strong> Quà Tết sẽ được gói và gửi đi trong 24 giờ.';
      } else {
        cartEls.shipText.classList.remove('is-done');
        cartEls.shipText.innerHTML = `Thêm <strong>${money(remaining)}₫</strong> để được miễn phí vận chuyển.`;
      }
    }
    if (cartEls.shipProgress) {
      const pct = Math.min((subtotal / FREE_SHIP) * 100, 100);
      cartEls.shipProgress.style.width = `${count === 0 ? 0 : pct}%`;
    }

    updateCartBadge();
  };

  const addToCart = (id, qty = 1, openDrawer = false) => {
    const p = getProduct(id);
    if (!p) return;
    const amount = Math.max(1, Math.min(99, Number(qty) || 1));
    const found = cart.find((i) => i.id === id);
    if (found) found.qty = Math.min(99, found.qty + amount);
    else cart.push({ id, qty: amount });
    persistCart();
    renderCart();
    toast(`<strong>${p.name}</strong> · ${p.sub} đã được thêm vào giỏ.`);
    if (openDrawer) openCart();
  };

  const setQty = (id, delta) => {
    const item = cart.find((i) => i.id === id);
    if (!item) return;
    item.qty = Math.max(1, Math.min(99, item.qty + delta));
    persistCart();
    renderCart();
  };

  const removeItem = (id) => {
    const p = getProduct(id);
    cart = cart.filter((i) => i.id !== id);
    persistCart();
    renderCart();
    toast(`Đã xóa <strong>${p ? p.name : 'sản phẩm'}</strong> khỏi giỏ hàng.`, 'success', 2600);
  };

  if (cartEls.items) {
    cartEls.items.addEventListener('click', (e) => {
      const inc = e.target.closest('[data-cart-inc]');
      const dec = e.target.closest('[data-cart-dec]');
      const rem = e.target.closest('[data-cart-remove]');
      if (inc) setQty(inc.dataset.cartInc, 1);
      if (dec) setQty(dec.dataset.cartDec, -1);
      if (rem) removeItem(rem.dataset.cartRemove);
    });
  }

  /* ---------------------------------------------------------
     06. OVERLAYS: cart, menu, scrim, scroll lock
     --------------------------------------------------------- */
  const scrim = $('#scrim');
  const menu = $('#mobileMenu');
  const menuBtn = $('#menuBtn');
  let scrimTimer = 0;

  const anyOverlay = () =>
    (cartEls.drawer && cartEls.drawer.classList.contains('is-open')) ||
    (menu && menu.classList.contains('is-open')) ||
    ($('#productModal') && $('#productModal').classList.contains('is-open')) ||
    ($('#certLightbox') && $('#certLightbox').classList.contains('is-open'));

  const syncLock = () => {
    document.body.classList.toggle('is-locked', anyOverlay());
  };

  const showScrim = () => {
    if (!scrim) return;
    window.clearTimeout(scrimTimer);
    scrim.hidden = false;
    requestAnimationFrame(() => scrim.classList.add('is-open'));
  };

  const hideScrim = () => {
    if (!scrim) return;
    scrim.classList.remove('is-open');
    scrimTimer = window.setTimeout(() => { scrim.hidden = true; }, 380);
  };

  const openCart = () => {
    closeMenu();
    if (!cartEls.drawer) return;
    cartEls.drawer.classList.add('is-open');
    cartEls.drawer.setAttribute('aria-hidden', 'false');
    showScrim();
    syncLock();
    window.setTimeout(() => {
      const close = $('#cartClose');
      if (close) close.focus({ preventScroll: true });
    }, 120);
  };

  const closeCart = () => {
    if (!cartEls.drawer) return;
    cartEls.drawer.classList.remove('is-open');
    cartEls.drawer.setAttribute('aria-hidden', 'true');
    hideScrim();
    syncLock();
  };

  const openMenu = () => {
    if (!menu) return;
    closeCart();
    menu.classList.add('is-open');
    menu.setAttribute('aria-hidden', 'false');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
    showScrim();
    syncLock();
  };

  const closeMenu = () => {
    if (!menu) return;
    menu.classList.remove('is-open');
    menu.setAttribute('aria-hidden', 'true');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    if (!cartEls.drawer || !cartEls.drawer.classList.contains('is-open')) hideScrim();
    syncLock();
  };

  const cartBtn = $('#cartBtn');
  if (cartBtn) cartBtn.addEventListener('click', openCart);
  const cartClose = $('#cartClose');
  if (cartClose) cartClose.addEventListener('click', closeCart);
  const cartContinue = $('#cartContinue');
  if (cartContinue) {
    cartContinue.addEventListener('click', () => {
      closeCart();
      document.getElementById('bo-suu-tap')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }
  const cartEmptyBtn = $('#cartEmptyBtn');
  if (cartEmptyBtn) {
    cartEmptyBtn.addEventListener('click', () => {
      closeCart();
      document.getElementById('bo-suu-tap')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  if (menuBtn) menuBtn.addEventListener('click', openMenu);
  const menuClose = $('#menuClose');
  if (menuClose) menuClose.addEventListener('click', closeMenu);
  if (menu) {
    $$('a', menu).forEach((a) => a.addEventListener('click', closeMenu));
  }
  if (scrim) {
    scrim.addEventListener('click', () => {
      closeCart();
      closeMenu();
    });
  }

  const checkoutBtn = $('#checkoutBtn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (!cart.length) {
        toast('Giỏ quà đang trống. Hãy chọn một món quà Tết nhé!', 'error');
        return;
      }
      toast('Cảm ơn bạn! Đơn hàng demo đã được ghi nhận. Bảo Minh sẽ liên hệ xác nhận trong 24 giờ.', 'success', 5200);
      closeCart();
    });
  }

  renderCart();

  /* ---------------------------------------------------------
     07. PRODUCT MODAL
     --------------------------------------------------------- */
  const modal = $('#productModal');
  const modalContent = $('#modalContent');
  const modalPanel = $('.modal-panel', modal || document);
  let modalQty = 1;
  let lastFocus = null;

  const specRows = (p) => [
    ['Mã sản phẩm', p.id.toUpperCase()],
    ['Khối lượng', p.weight],
    ['Quy cách', p.sub],
    ['Hạn sử dụng', '12 tháng kể từ NSX'],
    ['Xuất xứ', 'Việt Nam'],
    ['Chứng nhận', p.tags.includes('vegan') ? 'HACCP · ISO 22000 · Halal · Vegan' : 'HACCP · ISO 22000 · Halal']
  ];

  const relatedProducts = (p) => {
    if (p.isGift) return products.filter((x) => ['gold-18', 'matcha-12', 'cacao-12'].includes(x.id));
    return products
      .filter((x) => x.id !== p.id && x.line === p.line && x.line !== 'gift')
      .slice(0, 3);
  };

  const relatedHTML = (p) => {
    const rel = relatedProducts(p);
    if (!rel.length) return '';
    return `
      <div class="modal-related">
        <div class="modal-related-head">
          <h3>Có thể bạn cũng thích</h3>
          <span>Cùng bộ sưu tập</span>
        </div>
        <div class="related-row">
          ${rel.map((r) => `
            <button class="related-card" type="button" data-related="${r.id}">
              <img src="${r.image}" alt="${r.name}" style="--zoom:${r.zoom || 1}"${fallbackAttr(r)} loading="lazy">
              <span>${r.name}<br>${r.sub}</span>
              <strong>${money(r.price)}₫</strong>
            </button>`).join('')}
        </div>
      </div>`;
  };

  const productModalHTML = (p) => {
    const save = saveAmount(p);
    return `
      <div class="modal-grid">
        <div class="modal-media">
          <div class="modal-media-badges">${badgesHTML(p, 3)}</div>
          <img src="${p.image}" alt="${p.name} — ${p.sub}" style="--zoom:${p.zoom || 1}"${fallbackAttr(p)}>
          <div class="modal-media-foot">
            <span><svg class="i"><use href="#i-shield"/></svg> Chính hãng</span>
            <span><svg class="i"><use href="#i-truck"/></svg> Giao 2–4 ngày</span>
            <span><svg class="i"><use href="#i-gift"/></svg> Kèm lì xì</span>
          </div>
        </div>
        <div class="modal-info">
          <p class="modal-line">${p.lineLabel}</p>
          <h2 class="modal-title" id="modalTitle">${p.name}<small>${p.spec}</small></h2>
          <div class="modal-meta">
            ${starsHTML()}
            <b>${p.rating.toFixed(1)}</b>
            <span>${p.reviews} đánh giá</span>
            <span class="dot-sep"></span>
            <span>Mã: ${p.id.toUpperCase()}</span>
          </div>
          <div class="modal-price">
            <span class="price-now">${money(p.price)}<sup>₫</sup></span>
            ${p.oldPrice ? `<span class="price-old">${money(p.oldPrice)}₫</span>` : ''}
            ${save ? `<span class="save-pill">Tiết kiệm ${money(save)}₫</span>` : ''}
          </div>
          <p class="modal-desc">${p.desc}</p>
          <div class="modal-notes">${p.notes.map((n) => `<span>${n}</span>`).join('')}</div>
          <dl class="modal-specs">
            ${specRows(p).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}
          </dl>
          <div class="modal-gift-note">
            <svg class="i"><use href="#i-gift"/></svg>
            Tặng kèm 1 phong bao lì xì Tết 2027 cho mỗi sản phẩm trong bộ sưu tập.
          </div>
          <div class="modal-buy">
            <div class="qty" role="group" aria-label="Chọn số lượng">
              <button type="button" data-modal-dec aria-label="Giảm số lượng"><svg class="i"><use href="#i-minus"/></svg></button>
              <span id="modalQty">1</span>
              <button type="button" data-modal-inc aria-label="Tăng số lượng"><svg class="i"><use href="#i-plus"/></svg></button>
            </div>
            <button class="btn btn-red" type="button" data-modal-add="${p.id}">
              Thêm vào giỏ <svg class="i"><use href="#i-bag"/></svg>
            </button>
            <button class="btn btn-gold" type="button" data-modal-buy="${p.id}">Mua ngay</button>
          </div>
          <div class="modal-trust">
            <span><svg class="i"><use href="#i-truck"/></svg> Miễn phí ship đơn 500K</span>
            <span><svg class="i"><use href="#i-shield"/></svg> Đổi trả 7 ngày</span>
            <span><svg class="i"><use href="#i-lock"/></svg> Thanh toán bảo mật</span>
          </div>
          <div class="modal-accordion">
            ${[
              ['Thành phần', p.ingredients],
              ['Hướng dẫn pha', p.usage],
              ['Bảo quản', p.storage]
            ].map(([title, body], idx) => `
              <div class="acc-item${idx === 0 ? ' is-open' : ''}">
                <button class="acc-head" type="button">${title} <svg class="i"><use href="#i-chevron"/></svg></button>
                <div class="acc-body">${body}</div>
              </div>`).join('')}
          </div>
          ${relatedHTML(p)}
        </div>
      </div>`;
  };

  const giftModalHTML = (p) => {
    const save = saveAmount(p);
    return `
      <div class="modal-grid">
        <div class="modal-media">
          <div class="modal-media-badges">${badgesHTML(p, 3)}</div>
          <img src="${p.image}" alt="${p.name}" style="--zoom:${p.zoom || 1}"${fallbackAttr(p)}>
          <div class="modal-media-foot">
            <span><svg class="i"><use href="#i-gift"/></svg> Hộp quà Tết</span>
            <span><svg class="i"><use href="#i-shield"/></svg> Đóng gói chuẩn</span>
            <span><svg class="i"><use href="#i-truck"/></svg> Giao trước Tết</span>
          </div>
        </div>
        <div class="modal-info">
          <p class="modal-line">${p.lineLabel}</p>
          <h2 class="modal-title" id="modalTitle">${p.name}<small>${p.sub} · Phiên bản giới hạn 500 hộp</small></h2>
          <div class="modal-meta">
            ${starsHTML()}
            <b>${p.rating.toFixed(1)}</b>
            <span>${p.reviews} đánh giá</span>
            <span class="dot-sep"></span>
            <span>Set quà tặng</span>
          </div>
          <div class="modal-price">
            <span class="price-now">${money(p.price)}<sup>₫</sup></span>
            <span class="price-old">${money(p.oldPrice)}₫</span>
            <span class="save-pill">Tiết kiệm ${money(save)}₫</span>
          </div>
          <p class="modal-desc">${p.desc}</p>
          <div class="modal-notes">${p.notes.map((n) => `<span>${n}</span>`).join('')}</div>
          <dl class="modal-specs">
            <div><dt>Bộ quà gồm</dt><dd>3 sản phẩm</dd></div>
            <div><dt>Quà tặng kèm</dt><dd>10 lì xì + thiệp</dd></div>
            <div><dt>Quy cách</dt><dd>Hộp quà cứng</dd></div>
            <div><dt>Kích thước</dt><dd>32 × 24 × 10 cm</dd></div>
            <div><dt>Hạn sử dụng</dt><dd>12 tháng kể từ NSX</dd></div>
            <div><dt>Xuất xứ</dt><dd>Việt Nam</dd></div>
          </dl>
          <div class="modal-gift-note">
            <svg class="i"><use href="#i-gift"/></svg>
            Có thể in logo và lời chúc theo yêu cầu cho đơn từ 50 hộp.
          </div>
          <div class="modal-buy">
            <div class="qty" role="group" aria-label="Chọn số lượng">
              <button type="button" data-modal-dec aria-label="Giảm số lượng"><svg class="i"><use href="#i-minus"/></svg></button>
              <span id="modalQty">1</span>
              <button type="button" data-modal-inc aria-label="Tăng số lượng"><svg class="i"><use href="#i-plus"/></svg></button>
            </div>
            <button class="btn btn-red" type="button" data-modal-add="${p.id}">
              Thêm vào giỏ <svg class="i"><use href="#i-bag"/></svg>
            </button>
            <button class="btn btn-gold" type="button" data-modal-buy="${p.id}">Mua ngay</button>
          </div>
          <div class="modal-trust">
            <span><svg class="i"><use href="#i-truck"/></svg> Giao toàn quốc</span>
            <span><svg class="i"><use href="#i-shield"/></svg> Đổi trả 7 ngày</span>
            <span><svg class="i"><use href="#i-lock"/></svg> Thanh toán bảo mật</span>
          </div>
          <div class="modal-accordion">
            <div class="acc-item is-open">
              <button class="acc-head" type="button">Hộp quà gồm những gì? <svg class="i"><use href="#i-chevron"/></svg></button>
              <div class="acc-body">Café Quán Gold 3in1 túi 18 gói · Matcha Legacy hộp 12 gói · Cacao Milk Legacy hộp 12 gói · Bộ 10 phong bao lì xì Bảo Minh · Thiệp chúc Tết in sẵn.</div>
            </div>
            <div class="acc-item">
              <button class="acc-head" type="button">Đóng gói &amp; vận chuyển <svg class="i"><use href="#i-chevron"/></svg></button>
              <div class="acc-body">Hộp quà được đóng thủ công, bọc chống sốc và giao trong hộp carton bảo vệ. Đặt trước 20/01/2027 để kịp giao trước Tết.</div>
            </div>
            <div class="acc-item">
              <button class="acc-head" type="button">Chính sách đổi trả <svg class="i"><use href="#i-chevron"/></svg></button>
              <div class="acc-body">Hỗ trợ đổi mới trong 7 ngày nếu sản phẩm lỗi do vận chuyển hoặc sai mẫu. Vui lòng giữ nguyên bao bì và liên hệ hotline 1900 636 789.</div>
            </div>
          </div>
          ${relatedHTML(p)}
        </div>
      </div>`;
  };

  const openProduct = (id) => {
    const p = getProduct(id);
    if (!p || !modal) return;
    lastFocus = document.activeElement;
    modalQty = 1;
    if (modalContent) {
      modalContent.innerHTML = p.isGift ? giftModalHTML(p) : productModalHTML(p);
    }
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    if (modalPanel) modalPanel.scrollTop = 0;
    syncLock();
    window.setTimeout(() => {
      const close = $('.modal-close', modal);
      if (close) close.focus({ preventScroll: true });
    }, 160);
  };

  const closeProduct = () => {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    syncLock();
    if (lastFocus && typeof lastFocus.focus === 'function') {
      lastFocus.focus({ preventScroll: true });
    }
  };

  if (modal) {
    $$('[data-close-modal]', modal).forEach((el) => el.addEventListener('click', closeProduct));
  }
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (modal && modal.classList.contains('is-open')) closeProduct();
    else if (cartEls.drawer && cartEls.drawer.classList.contains('is-open')) closeCart();
    else if (menu && menu.classList.contains('is-open')) closeMenu();
  });

  if (modalContent) {
    modalContent.addEventListener('click', (e) => {
      const inc = e.target.closest('[data-modal-inc]');
      const dec = e.target.closest('[data-modal-dec]');
      const add = e.target.closest('[data-modal-add]');
      const buy = e.target.closest('[data-modal-buy]');
      const acc = e.target.closest('.acc-head');
      const related = e.target.closest('[data-related]');

      if (inc || dec) {
        modalQty = Math.max(1, Math.min(99, modalQty + (inc ? 1 : -1)));
        const label = $('#modalQty');
        if (label) label.textContent = String(modalQty);
      }
      if (add) {
        addToCart(add.dataset.modalAdd, modalQty);
        modalQty = 1;
        const label = $('#modalQty');
        if (label) label.textContent = '1';
      }
      if (buy) {
        addToCart(buy.dataset.modalBuy, modalQty, true);
        modalQty = 1;
        closeProduct();
      }
      if (acc) {
        const item = acc.closest('.acc-item');
        if (item) item.classList.toggle('is-open');
      }
      if (related) {
        openProduct(related.dataset.related);
      }
    });
  }

  // Delegated add / detail actions (cards, gift section)
  document.addEventListener('click', (e) => {
    const add = e.target.closest('[data-add]');
    if (add) {
      e.preventDefault();
      addToCart(add.dataset.add, 1);
      return;
    }
    const detail = e.target.closest('[data-detail]');
    if (detail) {
      e.preventDefault();
      openProduct(detail.dataset.detail);
    }
  });

  /* ---------------------------------------------------------
     08. NEWSLETTER
     --------------------------------------------------------- */
  const newsletterForm = $('#newsletterForm');
  if (newsletterForm) {
    const fields = {
      name: $('#nlName'),
      phone: $('#nlPhone'),
      email: $('#nlEmail'),
      consent: $('#nlConsent')
    };

    const clearInvalid = () => {
      Object.values(fields).forEach((el) => el && el.classList.remove('is-invalid'));
    };

    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      clearInvalid();
      const name = fields.name ? fields.name.value.trim() : '';
      const phone = fields.phone ? fields.phone.value.replace(/[\s.\-]/g, '') : '';
      const email = fields.email ? fields.email.value.trim() : '';
      const consent = fields.consent ? fields.consent.checked : false;
      let firstInvalid = null;

      if (name.length < 2) { fields.name?.classList.add('is-invalid'); firstInvalid = firstInvalid || fields.name; }
      if (!/^0\d{9,10}$/.test(phone)) { fields.phone?.classList.add('is-invalid'); firstInvalid = firstInvalid || fields.phone; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { fields.email?.classList.add('is-invalid'); firstInvalid = firstInvalid || fields.email; }
      if (!consent) { firstInvalid = firstInvalid || fields.consent; }

      if (firstInvalid) {
        toast('Vui lòng kiểm tra lại họ tên, số điện thoại, email và ô đồng ý.', 'error');
        if (firstInvalid.focus) firstInvalid.focus({ preventScroll: false });
        return;
      }

      toast('Đã gửi yêu cầu! Bảo Minh sẽ liên hệ báo giá trong vòng 24 giờ làm việc.', 'success', 5000);
      newsletterForm.reset();
    });

    Object.values(fields).forEach((el) => {
      if (!el) return;
      el.addEventListener('input', () => el.classList.remove('is-invalid'));
      el.addEventListener('change', () => el.classList.remove('is-invalid'));
    });
  }

  /* ---------------------------------------------------------
     08B. CERTIFICATE LIGHTBOX
     --------------------------------------------------------- */
  const CERTIFICATES = {
    haccp: {
      title: 'HACCP',
      image: 'assets/img/cert-haccp.webp',
      alt: 'Chứng nhận HACCP của Bảo Minh',
      desc: 'Hệ thống phân tích mối nguy và điểm kiểm soát tới hạn (HACCP) — kiểm soát an toàn thực phẩm trong từng công đoạn, từ nguyên liệu đến thành phẩm.'
    },
    iso: {
      title: 'ISO 22000',
      image: 'assets/img/cert-iso.webp',
      alt: 'Chứng nhận ISO 22000 của Bảo Minh',
      desc: 'Hệ thống quản lý an toàn thực phẩm theo tiêu chuẩn quốc tế ISO 22000, đảm bảo tính nhất quán và khả năng truy xuất nguồn gốc.'
    },
    halal: {
      title: 'Halal',
      image: 'assets/img/cert-halal.webp',
      alt: 'Chứng nhận Halal của Bảo Minh',
      desc: 'Chứng nhận Halal đáp ứng yêu cầu về nguyên liệu và quy trình sản xuất cho thị trường Hồi giáo và các đối tác quốc tế.'
    }
  };

  const certLightbox = $('#certLightbox');
  const certImg = $('#certLightboxImg');
  const certTitle = $('#certLightboxTitle');
  const certDesc = $('#certLightboxDesc');
  let certLastFocus = null;

  const openCert = (key) => {
    const cert = CERTIFICATES[key];
    if (!cert || !certLightbox) return;
    certLastFocus = document.activeElement;
    if (certImg) {
      certImg.src = cert.image;
      certImg.alt = cert.alt;
    }
    if (certTitle) certTitle.textContent = cert.title;
    if (certDesc) certDesc.textContent = cert.desc;
    certLightbox.classList.add('is-open');
    certLightbox.setAttribute('aria-hidden', 'false');
    syncLock();
    window.setTimeout(() => {
      const close = $('.modal-close', certLightbox);
      if (close) close.focus({ preventScroll: true });
    }, 100);
  };

  const closeCert = () => {
    if (!certLightbox) return;
    certLightbox.classList.remove('is-open');
    certLightbox.setAttribute('aria-hidden', 'true');
    syncLock();
    if (certLastFocus && typeof certLastFocus.focus === 'function') {
      certLastFocus.focus({ preventScroll: true });
    }
  };

  if (certLightbox) {
    $$('[data-cert-close]', certLightbox).forEach((el) => el.addEventListener('click', closeCert));
    $$('.cert-card[data-cert]').forEach((card) => {
      const open = () => openCert(card.dataset.cert);
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && certLightbox.classList.contains('is-open')) closeCert();
    });
  }

  /* ---------------------------------------------------------
     09. HEADER / SEARCH / REVEAL / COUNTERS
     --------------------------------------------------------- */
  const header = $('#siteHeader');
  const progress = $('#scrollProgress');

  const onScroll = () => {
    const y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-scrolled', y > 12);
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = `${max > 0 ? Math.min((y / max) * 100, 100) : 0}%`;
    }
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const searchBtn = $('#searchBtn');
  if (searchBtn) {
    searchBtn.addEventListener('click', () => {
      document.getElementById('bo-suu-tap')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
      window.setTimeout(() => {
        if (searchInput) searchInput.focus({ preventScroll: true });
      }, reduceMotion ? 0 : 650);
    });
  }

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    $$('[data-reveal]').forEach((el) => revealObserver.observe(el));
  } else {
    $$('[data-reveal]').forEach((el) => el.classList.add('is-visible'));
  }

  const animateCount = (el) => {
    const target = Number(el.dataset.count) || 0;
    if (reduceMotion) { el.textContent = String(target); return; }
    const start = performance.now();
    const duration = 1300;
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = String(Math.round(target * eased));
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = String(target);
    };
    requestAnimationFrame(tick);
  };

  const stats = $('.hero-stats');
  if (stats && 'IntersectionObserver' in window) {
    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          $$('.count', stats).forEach(animateCount);
          countObserver.disconnect();
        });
      },
      { threshold: 0.4 }
    );
    countObserver.observe(stats);
  }

  /* ---------------------------------------------------------
     10. HERO PARALLAX
     --------------------------------------------------------- */
  const hero = $('#hero');
  const stage = $('#heroStage');
  if (stage) {
    $$('[data-depth]', stage).forEach((el) => {
      el.style.setProperty('--depth', el.dataset.depth || '10');
    });
  }
  if (stage && finePointer && !reduceMotion) {
    let raf = 0;
    let mx = 0;
    let my = 0;
    const apply = () => {
      stage.style.setProperty('--mx', mx.toFixed(3));
      stage.style.setProperty('--my', my.toFixed(3));
      raf = 0;
    };
    stage.addEventListener('pointermove', (e) => {
      const r = stage.getBoundingClientRect();
      mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      my = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(apply);
    }, { passive: true });
    stage.addEventListener('pointerleave', () => {
      mx = 0;
      my = 0;
      apply();
    });
  }

  /* ---------------------------------------------------------
     11. GIFT BOX 3D DRAG
     --------------------------------------------------------- */
  const giftStage = $('#giftStage');
  const giftBox = $('#giftBox');
  if (giftStage && giftBox) {
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let rotX = 0;
    let rotY = 0;

    const setRotation = () => {
      giftBox.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
    };

    giftStage.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      rotX = 0;
      rotY = 0;
      giftStage.classList.add('is-dragging');
      giftBox.style.transition = 'none';
      try { giftStage.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    });

    giftStage.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      rotY = Math.max(-55, Math.min(55, dx * 0.35));
      rotX = Math.max(-22, Math.min(22, -dy * 0.22));
      setRotation();
    });

    const endDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      giftStage.classList.remove('is-dragging');
      giftBox.style.transition = 'transform .9s cubic-bezier(.22,.68,.16,1)';
      rotX = 0;
      rotY = 0;
      setRotation();
      try { giftStage.releasePointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      window.setTimeout(() => { giftBox.style.transition = ''; }, 950);
    };

    giftStage.addEventListener('pointerup', endDrag);
    giftStage.addEventListener('pointercancel', endDrag);
    giftStage.addEventListener('pointerleave', endDrag);
  }

  /* ---------------------------------------------------------
     12. SMOOTH ANCHOR FOCUS / CURRENT YEAR
     --------------------------------------------------------- */
  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', () => {
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (target) target.setAttribute('tabindex', '-1');
    });
  });
})();
