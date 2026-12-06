/**
 * 1. 作品集資料庫 (使用穩定隨機藝術/設計主題圖片)
 */
const PROJECTS = [
  {
    id: "PRJ-01",
    title: "SYNTHETIC DREAMS 合成夢境",
    category: "GRAPHIC",
    year: "2026",
    client: "聲波實驗室 SoundLab",
    medium: "海報設計 / 孔版印刷 Risograph",
    img: "images/works/work-01.png",
     images: [ 
      "images/works/work-01a.png",
      "images/works/work-01b.png",
      "images/works/work-01c.png",
      "images/works/work-01d.png",
    ],
    desc: "為電子音樂節打造的視覺識別系統，結合早期的類比電視雜訊與螢光油墨雙色套印，呈現迷幻且具顆粒感的復古未來主義。"
  },
  {
    id: "PRJ-02",
    title: "HYPERTEXT GARDEN 超文本花園",
    category: "WEB",
    year: "2025",
    client: "台北數位藝術節",
    medium: "互動網頁 / HTML5 Canvas",
    img: "images/works/work-02.png",
    images: [ 
      "images/works/work-02a.png",
      "images/works/work-02b.png",
    ],
    desc: "探索非線性閱讀體驗的實驗性網站，將詩歌拆解為可隨意拖曳重組的視窗碎片，每位訪客都能編排屬於自己的數位詩集。"
  },
  {
    id: "PRJ-03",
    title: "TOKYO MIDNIGHT 35MM",
    category: "PHOTO",
    year: "2025",
    client: "自主攝影計畫",
    medium: "35mm 底片攝影 / 手工攝影集",
    img: "images/works/work-03.png",
    images: [ 
      "images/works/work-03a.png",
      "images/works/work-03b.png",
      "images/works/work-03c.png",
      "images/works/work-03d.png",
    ],
    desc: "使用過期底片記錄深夜東京街頭的霓虹招牌與自動販賣機微光，全書採用裸背線裝工藝，展現粗獷的時間痕跡。"
  },
  {
    id: "PRJ-04",
    title: "BRUTALIST ARCHIVE 粗獷建築誌",
    category: "GRAPHIC",
    year: "2024",
    client: "獨立出版工作室",
    medium: "書籍裝幀 / 排版設計",
    img: "images/works/work-04.png",
      images: [ 
      "images/works/work-04a.png",
      "images/works/work-04b.png",
      "images/works/work-04c.png",
    ],
    desc: "收錄台灣 1970 年代現代主義與粗獷主義公共建築，以高對比黑白網點印刷與等寬字體編排，向早期建築檔案致敬。"
  },
  {
    id: "PRJ-05",
    title: "OS_98 VIRTUAL DESKTOP",
    category: "WEB",
    year: "2024",
    client: "Muses 線上展覽",
    medium: "Creative Coding / 互動介面",
    img: "images/works/work-05.png",
    images: [ 
      "images/works/work-05a.png",
      "images/works/work-05b.png",
      "images/works/work-05c.png",
      "images/works/work-05d.png",
    ],
    desc: "重現 90 年代個人電腦作業系統的懷舊介面，讓使用者在模擬的資料夾、記事本與小畫家視窗中探索當代藝術家的創作手稿。"
  },
  {
    id: "PRJ-06",
    title: "CHROMATIC NOISE 色彩噪點",
    category: "PHOTO",
    year: "2023",
    client: "當代視覺季刊",
    medium: "掃描器實驗攝影 / 混合媒材",
    img: "images/works/work-06.png",
    images: [ 
      "images/works/work-06.png",
      "images/works/work-06a.jpg",
      "images/works/work-06b.png",
      "images/works/work-06c.png",
      "images/works/work-06d.png",
    ],
    desc: "利用平台式掃描器在掃描過程中移動透明壓克力與反光材質，捕捉光線折射與數位感測器產生的意外色彩條紋。"
  },
  {
    id: "PRJ-07",
    title: "TYPE FOUNDRY 09 字體實驗",
    category: "GRAPHIC",
    year: "2023",
    client: "字體設計工作坊",
    medium: "點陣字體設計 / 動態海報",
    img: "images/works/work-07.png",
    images: [ 
      "images/works/work-07a.png",
      "images/works/work-07b.png",
      "images/works/work-07c.png",
      "images/works/work-07d.png",
      "images/works/work-07e.png",
      "images/works/work-07f.png",
    ],
    desc: "以低解析度螢幕像素為靈感開發的實驗性中英文字體系統，結合動態海報展現字體在極端縮放下的幾何張力。"
  },
  {
    id: "PRJ-08",
    title: "OBJECT MEMORY 器物記憶庫",
    category: "WEB",
    year: "2022",
    client: "文化記憶保存計畫",
    medium: "3D 掃描 / 網頁典藏館",
    img: "images/works/work-08.png",
    images: [ 
      "images/works/work-08a.png",
      "images/works/work-08b.png",
      "images/works/work-08c.png",
      "images/works/work-08d.png",
      "images/works/work-08e.png",
      "images/works/work-08f.png",
      "images/works/work-08g.png",
      "images/works/work-08h.png",
    ],
    desc: "將日常舊物（隨身聽、軟碟片、老式相機）進行數位化建檔，並以散落拼貼的網頁形式呈現每件物品背後的故事。"
  },
   {
    id: "PRJ-09",
    title: "TYPE FOUNDRY 09 字體實驗",
    category: "GRAPHIC",
    year: "2023",
    client: "字體設計工作坊",
    medium: "點陣字體設計 / 動態海報",
    img: "images/works/work-09.png",
    images: [ 
      "images/works/work-09a.png",
      "images/works/work-09c.png",
      "images/works/work-09d.png",
      "images/works/work-09b.png",
    ],
    desc: "以低解析度螢幕像素為靈感開發的實驗性中英文字體系統，結合動態海報展現字體在極端縮放下的幾何張力。"
  },
    {
    id: "PRJ-06",
    title: "CHROMATIC NOISE 色彩噪點",
    category: "PHOTO",
    year: "2023",
    client: "當代視覺季刊",
    medium: "掃描器實驗攝影 / 混合媒材",
    img: "images/works/work-10.png",
    images: [ 
      "images/works/work-10.png",
      "images/works/work-10a.png",
      "images/works/work-10b.png",
      "images/works/work-10c.png",
      "images/works/work-10d.png",
      "images/works/work-10e.png",
    ],
    desc: "利用平台式掃描器在掃描過程中移動透明壓克力與反光材質，捕捉光線折射與數位感測器產生的意外色彩條紋。"
  },
];

/**
 * 裝飾性復古貼紙資料 (同樣可於畫布中自由拖拉)
 */
const STICKERS = [
  { text: "<small>SPECIAL SALE</small><b>RK.800</b>", cls: "s-circle c-cream", rot: -8 },
  { text: "<small>SEXY PRICE</small><b>FREE</b>", cls: "s-burst c-red", rot: 6 },
  { text: "<small>OUR PRICE</small><b>NT.67</b>", cls: "s-tag c-sky", rot: -4 },
  { text: "<b>1.07</b>", cls: "s-stripe c-white", rot: 5 }
];

// 全域狀態管理
let highestZIndex = 20;
let currentModalIndex = 0;
let draggableElements = []; // 儲存所有可拖拉元素的狀態與座標
let tidied = false;         // 目前是否為「整齊排列」狀態（視窗縮放時需重排）

/**
 * 2. 初始化網站
 */
window.addEventListener("DOMContentLoaded", () => {
  loadSavedTheme();
  layoutChrome();
  document.fonts.ready.then(layoutChrome);
  initScatterCanvas();
  runIntro();
  renderArchiveTable();
  initGuestbook();
  updateClock();
  setInterval(updateClock, 1000);

  // 點擊頁首任何貼紙按鈕（含 LOGO、導覽、THEME）都會強制關閉作品彈窗
  document.querySelector("header.top-bar").addEventListener("click", (e) => {
    if (e.target.closest(".sticker")) closeProjectModal();
  });

  // 視窗大小改變時確保物件不超出邊界
  window.addEventListener("resize", () => {
    clampAllItemsToViewport();
  });

  // 鍵盤 ESC 關閉視窗與左右鍵切換作品
  window.addEventListener("keydown", (e) => {
    const modal = document.getElementById("project-modal-backdrop");
    if (!modal.classList.contains("open")) return;
    if (e.key === "Escape") closeProjectModal();
    if (e.key === "ArrowLeft") navigateProject(-1);
    if (e.key === "ArrowRight") navigateProject(1);
  });
});

const BASKET_BOTTOM_GAP = 56; // 購物籃底部預留（陰影、微傾斜與下方狀態列），想讓籃子再大一點可調小這個數字
const BASKET_RATIO = 1.6219; // 購物籃橫放圖的寬 / 高

/**
 * 3. 建立散落畫布上的作品卡片（純圖片）與裝飾貼紙
 */
const randomTilt = (range) => +(Math.random() * range * 2 - range).toFixed(1);

function initScatterCanvas() {
  const stage = document.getElementById("scatter-stage");
  stage.innerHTML = "";
  draggableElements = [];
  layoutBasket();

  // 作品卡片：只有圖片，沒有任何文字；點擊仍會開啟說明視窗
  PROJECTS.forEach((proj, index) => {
    const tilt = randomTilt(5);
    const wrapper = document.createElement("div");
    wrapper.className = "drag-item";
    wrapper.dataset.category = proj.category;
    wrapper.dataset.index = index;
    wrapper.style.zIndex = 10 + index;

    // 紙紋：每張卡片取皺褶紙張的不同區塊
    const paperPos = `--px: ${Math.round(Math.random() * 100)}%; --py: ${Math.round(Math.random() * 100)}%`;
    wrapper.innerHTML = `
      <div class="art-card-frame" style="--r: ${tilt}deg; --d: ${index * 0.07}s; ${paperPos}">
        <img src="${proj.img}" alt="${proj.title}" draggable="false" />
      </div>
    `;
    registerItem(stage, wrapper, { tilt, isProject: true, projectIndex: index });
  });

  // 裝飾貼紙（形狀與顏色見 style.css 的 .s-* / .c-*）
  STICKERS.forEach((stk, idx) => {
    const wrapper = document.createElement("div");
    wrapper.className = "drag-item";
    wrapper.dataset.category = "STICKER";
    wrapper.style.zIndex = 30 + idx;
    wrapper.innerHTML = `
      <div class="art-card-frame sticker ${stk.cls}" style="--r: ${stk.rot}deg; --d: ${(PROJECTS.length + idx) * 0.07}s;">${stk.text}</div>
    `;
    registerItem(stage, wrapper, { tilt: stk.rot, isProject: false });
  });

  scatterAllItems(false);  // 先算好最終位置
  prepareIntro();          // 再把所有物件移到畫面外，等載入完成後飛入
}

function registerItem(stage, wrapper, data) {
  stage.appendChild(wrapper);
  const item = { el: wrapper, frame: wrapper.querySelector(".art-card-frame"), x: 0, y: 0, ...data };
  draggableElements.push(item);
  attachDragEvents(item);
}

/**
 * 4. 位置工具：邊界限制、移動、傾斜
 */
function getBounds(item) {
  const stage = document.getElementById("view-canvas");
  return {
    minX: 12,
    minY: hudSafeTop(), // 避開頂部 HUD 按鈕列
    maxX: Math.max(12, stage.clientWidth - item.el.offsetWidth - 12),
    maxY: Math.max(hudSafeTop(), stage.clientHeight - item.el.offsetHeight - 40) // 40 = 底部狀態列
  };
}

function moveItem(item, x, y) {
  const b = getBounds(item);
  item.x = Math.min(Math.max(b.minX, x), b.maxX);
  item.y = Math.min(Math.max(b.minY, y), b.maxY);
  applyTransform(item);
}

function setTilt(item, deg) {
  item.frame.style.setProperty("--r", deg + "deg");
}

function applyTransform(item) {
  item.el.style.transform = `translate3d(${item.x}px, ${item.y}px, 0)`;
}

/**
 * 5. 拖拉互動（Pointer Events，滑鼠與觸控通用）
 *    抓起：卡片放大、陰影加深 → 拖曳：依移動速度搖晃傾斜（彈簧回彈）
 *    放開：慣性滑行、撞牆反彈，傾斜回到小角度；移動小於 6px 視為點擊
 */
function attachDragEvents(item) {
  const el = item.el;
  let startX = 0, startY = 0, originX = 0, originY = 0;
  let lastX = 0, lastY = 0, vx = 0, vy = 0;
  let moved = 0, active = false, raf = 0;

  item.stop = () => cancelAnimationFrame(raf);

  el.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    active = true;
    moved = 0;
    tidied = false;
    el.setPointerCapture(e.pointerId);
    cancelAnimationFrame(raf);

    // 若正在過渡動畫中被抓住，從目前畫面上的位置接手，避免跳位
    if (el.classList.contains("is-animating")) {
      const m = new DOMMatrixReadOnly(getComputedStyle(el).transform);
      item.x = m.m41;
      item.y = m.m42;
      applyTransform(item);
    }

    startX = lastX = e.clientX;
    startY = lastY = e.clientY;
    originX = item.x;
    originY = item.y;
    vx = vy = 0;

    highestZIndex += 1;
    el.style.zIndex = highestZIndex;
    el.classList.remove("is-animating");
    el.classList.add("is-dragging");
  });

  el.addEventListener("pointermove", (e) => {
    if (!active) return;
    moved = Math.max(moved, Math.hypot(e.clientX - startX, e.clientY - startY));

    // 速度做平滑處理，傾斜角度跟著水平速度走
    vx = vx * 0.5 + (e.clientX - lastX) * 0.5;
    vy = vy * 0.5 + (e.clientY - lastY) * 0.5;
    lastX = e.clientX;
    lastY = e.clientY;

    moveItem(item, originX + e.clientX - startX, originY + e.clientY - startY);
    setTilt(item, Math.max(-14, Math.min(14, vx * 0.7)));

    document.getElementById("status-coords").textContent =
      `POS: X:${Math.round(item.x)} Y:${Math.round(item.y)} | DRAGGING`;
  });

  const release = (e) => {
    if (!active) return;
    active = false;
    el.classList.remove("is-dragging");

    // 單純點擊 -> 開啟作品詳情視窗
    if (e.type === "pointerup" && moved < 6 && item.isProject) {
      setTilt(item, item.tilt);
      openProjectModal(item.projectIndex);
      return;
    }

    item.tilt = randomTilt(4);
    setTilt(item, item.tilt);

    const glide = () => {
      vx *= 0.93;
      vy *= 0.93;
      const b = getBounds(item);
      const x = item.x + vx;
      const y = item.y + vy;
      if (x < b.minX || x > b.maxX) vx *= -0.6; // 撞牆反彈
      if (y < b.minY || y > b.maxY) vy *= -0.6;
      moveItem(item, x, y);
      if (Math.abs(vx) + Math.abs(vy) > 0.4) raf = requestAnimationFrame(glide);
    };
    glide();
  };
  el.addEventListener("pointerup", release);
  el.addEventListener("pointercancel", release);
}

/**
 * 6. 隨機散落 / 整齊排列 / 視窗縮放
 */
function scatterAllItems(withAnimation = true) {
  const stage = document.getElementById("view-canvas");
  tidied = false;
  stage.style.height = "";            // 還原排列時撐高的舞台
  stage.classList.remove("is-tall");
  layoutBasket();

  draggableElements.forEach((item) => {
    item.stop();
    const z = basketRect; // 散落範圍 = 購物籃內
    const x0 = z.x + 14, x1 = Math.max(x0, z.x + z.w - item.el.offsetWidth - 14);
    const y0 = z.y + 14, y1 = Math.max(y0, z.y + z.h - item.el.offsetHeight - 14);
    item.tilt = randomTilt(6);
    setTilt(item, item.tilt);
    item.el.classList.toggle("is-animating", withAnimation);
    moveItem(item, x0 + Math.random() * (x1 - x0), y0 + Math.random() * (y1 - y0));
  });
}

/* 整齊排列：依實際尺寸逐列排放，卡片之間保留間距、絕不重疊；
   內容超出畫面時舞台自動加高（頁面可往下捲動），貼紙排在最後一列 */
function tidyGridItems(animate = true) {
  const stage = document.getElementById("view-canvas");
  tidied = true;
  stage.style.height = ""; // 先還原高度再量測

  const stageW = stage.clientWidth;
  const gap = stageW < 768 ? 16 : 28;
  const projects = draggableElements.filter((i) => i.isProject);
  const stickers = draggableElements.filter((i) => !i.isProject);

  const cardW = projects[0].el.offsetWidth;
  const cols = Math.max(1, Math.floor((stageW - 24 + gap) / (cardW + gap)));
  const startX = Math.max(12, (stageW - (cols * cardW + (cols - 1) * gap)) / 2);

  const spots = [];
  let x = startX, y = window.innerWidth < 768 ? 180 : 130, rowH = 0;
  const newRow = () => { y += rowH + gap; x = startX; rowH = 0; };

  projects.forEach((item, n) => {
    if (n > 0 && n % cols === 0) newRow();
    spots.push([item, x, y]);
    x += item.el.offsetWidth + gap;
    rowH = Math.max(rowH, item.el.offsetHeight);
  });
  if (stickers.length) newRow();
  stickers.forEach((item) => {
    const w = item.el.offsetWidth;
    if (x > startX && x + w > stageW - 12) newRow();
    spots.push([item, x, y]);
    x += w + gap;
    rowH = Math.max(rowH, item.el.offsetHeight);
  });

  const total = y + rowH + 56; // 56 = 底部狀態列與留白
  const tall = total > stage.clientHeight;
  if (tall) stage.style.height = total + "px";
  stage.classList.toggle("is-tall", tall);

  spots.forEach(([item, sx, sy]) => {
    item.stop();
    item.tilt = 0;
    setTilt(item, 0);
    item.el.classList.toggle("is-animating", animate);
    moveItem(item, sx, sy);
  });
}

function clampAllItemsToViewport() {
  layoutChrome();
  const stage = document.getElementById("view-canvas");
  if (!stage.classList.contains("active")) return;
  layoutBasket();
  if (tidied) { tidyGridItems(false); return; }
  draggableElements.forEach((item) => moveItem(item, item.x, item.y));
}

/**
 * 7. 畫布分類篩選
 */
function filterCanvas(category) {
  document.querySelectorAll(".filter-group [data-filter]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.filter === category);
  });

  draggableElements.forEach((item) => {
    const itemCat = item.el.dataset.category;
    if (category === "ALL" || itemCat === category || itemCat === "STICKER") {
      item.el.classList.remove("hidden-by-filter");
    } else {
      item.el.classList.add("hidden-by-filter");
    }
  });
}

/**
 * 8. 多頁面視圖切換 (SPA Routing)
 */
function showView(viewName) {
  document.querySelectorAll(".page-view").forEach((sec) => sec.classList.remove("active"));
  document.getElementById(`view-${viewName}`).classList.add("active");
  document.body.dataset.view = viewName;

  document.querySelectorAll(".main-nav [data-nav]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.nav === viewName);
  });

  const canvas = document.getElementById("view-canvas");
  if (viewName === "canvas") {          // 回到畫布：卡片重新彈入
    layoutBasket();
    canvas.classList.add("replay");
    setTimeout(() => canvas.classList.remove("replay"), 1600);
  }
  window.scrollTo({ top: 0 });
}

/**
 * 9. 作品清單表格渲染 (Archive View)
 */
function renderArchiveTable() {
  const tbody = document.getElementById("archive-table-body");
  tbody.innerHTML = PROJECTS.map((p, idx) => `
    <tr onclick="openProjectModal(${idx})">
      <td><img src="${p.img}" alt="${p.title}" class="table-thumb" /></td>
      <td><strong>${p.id}</strong><br><span style="font-size:12px;">${p.year}</span></td>
      <td><strong>${p.title}</strong></td>
      <td><span class="art-card-tag">${p.category}</span></td>
      <td>${p.medium}</td>
      <td><button class="retro-btn" style="padding:3px 8px;">開啟 →</button></td>
    </tr>
  `).join("");
}

/**
 * 10. 作品詳情彈出視窗控制 (Project Detail Modal)
 */
function openProjectModal(index) {
  currentModalIndex = index;
  const proj = PROJECTS[index];
  if (!proj) return;

  document.getElementById("modal-window-title").textContent = `${proj.id}_${proj.category}.EXE — 專案檢視器`;
  document.getElementById("modal-category-badge").textContent = proj.category;
  document.getElementById("modal-title").textContent = proj.title;
  document.getElementById("modal-year").textContent = proj.year;
  document.getElementById("modal-client").textContent = proj.client;
  document.getElementById("modal-medium").textContent = proj.medium;
  document.getElementById("modal-desc").textContent = proj.desc;

const list = proj.images || [proj.img, proj.extraImg];   // 有 images 就用它，沒有就維持原本兩張
document.getElementById("modal-gallery").innerHTML = list
  .filter(Boolean)
  .map((src, i) => `<img src="${src}" alt="${proj.title} 圖 ${i + 1}" loading="lazy" />`)
  .join("");

  document.getElementById("project-modal-backdrop").classList.add("open");
  document.body.classList.add("modal-open");     // 隱藏跑馬燈，避免擋住彈窗
  // 彈窗從貼紙按鈕列下方開始，標題列不會被頁首蓋住
  const rowBottom = document.querySelector(".top-row").getBoundingClientRect().bottom;
  document.getElementById("project-modal-backdrop").style.setProperty("--modal-top", Math.round(rowBottom + 12) + "px");
}

function closeProjectModal() {
  document.getElementById("project-modal-backdrop").classList.remove("open");
  document.body.classList.remove("modal-open");  // 跑馬燈恢復
}

function closeModalOnBackdrop(e) {
  if (e.target.id === "project-modal-backdrop") {
    closeProjectModal();
  }
}

function navigateProject(step) {
  const total = PROJECTS.length;
  currentModalIndex = (currentModalIndex + step + total) % total;
  openProjectModal(currentModalIndex);
}

/**
 * 11. 聯絡頁面功能：複製信箱 & 互動留言板
 */
function copyEmail() {
  const email = document.getElementById("email-text").textContent;
  const tempInput = document.createElement("input");
  tempInput.value = email;
  document.body.appendChild(tempInput);
  tempInput.select();
  document.execCommand("copy");
  document.body.removeChild(tempInput);

  const feedback = document.getElementById("copy-feedback");
  feedback.textContent = "✓ 已複製到剪貼簿！";
  setTimeout(() => (feedback.textContent = ""), 2500);
}

function initGuestbook() {
  const defaultEntries = [
    { name: "Pixel_Nomad", time: "2026/12/01", msg: "很喜歡這種可以隨意拖拉圖片的手感，很有 90 年代網路的自由精神！" },
    { name: "Muses_Curator", time: "2026/11/24", msg: "Risograph 的色彩表現太迷人了，期待看到更多實體刊物作品。" }
  ];
  const listEl = document.getElementById("guestbook-list");
  listEl.innerHTML = defaultEntries.map(item => createGuestbookHTML(item)).join("");
}

function handleGuestbookSubmit(e) {
  e.preventDefault();
  const nameInput = document.getElementById("gb-name");
  const msgInput = document.getElementById("gb-msg");
  const now = new Date();
  const dateStr = `${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, "0")}/${String(now.getDate()).padStart(2, "0")}`;

  const newEntry = {
    name: nameInput.value.trim(),
    time: dateStr,
    msg: msgInput.value.trim()
  };

  const listEl = document.getElementById("guestbook-list");
  listEl.insertAdjacentHTML("afterbegin", createGuestbookHTML(newEntry));
  nameInput.value = "";
  msgInput.value = "";
}

function createGuestbookHTML(entry) {
  const safeName = entry.name.replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const safeMsg = entry.msg.replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return `
    <div class="guestbook-entry">
      <div style="display:flex; justify-content:space-between; font-size:11px; color:var(--accent-link); font-weight:bold; margin-bottom:4px;">
        <span>@${safeName}</span>
        <span>${entry.time}</span>
      </div>
      <div style="font-size:13px;">${safeMsg}</div>
    </div>
  `;
}

function showToast(msg) {
  document.getElementById("status-coords").textContent = msg;
}

function updateClock() {
  const now = new Date();
  const timeStr = now.toLocaleTimeString("zh-TW", { hour12: false });
  document.getElementById("status-clock").textContent = `SYS_TIME: ${timeStr}`;
}

/**
 * 12. 主題配色切換 (THEME)
 *     對應 style.css 中的 html[data-theme="..."]；選擇會存在瀏覽器 localStorage
 */
const THEMES = [
  { id: "cobalt", name: "SKY" },
  { id: "lemon",  name: "LEMON" },
  { id: "grass",  name: "GRASS" },
  { id: "pink",   name: "PINK" }
];
let currentThemeIndex = 0;

function applyTheme(index) {
  currentThemeIndex = (index + THEMES.length) % THEMES.length;
  const theme = THEMES[currentThemeIndex];
  document.documentElement.dataset.theme = theme.id;
  const label = document.getElementById("theme-name");
  if (label) label.textContent = theme.name;
  try { localStorage.setItem("portfolio-theme", theme.id); } catch (err) { /* 隱私模式下忽略 */ }
}

function cycleTheme() {
  applyTheme(currentThemeIndex + 1);
  showToast(`THEME: ${THEMES[currentThemeIndex].name}`);
}

function loadSavedTheme() {
  let saved = null;
  try { saved = localStorage.getItem("portfolio-theme"); } catch (err) { /* 忽略 */ }
  const index = THEMES.findIndex((t) => t.id === saved);
  applyTheme(index >= 0 ? index : 0);
}

/**
 * 13. 購物籃版面：依畫布大小選橫放 / 直放，並記錄籃內範圍（散落時物件會落在籃子裡）
 */
let basketRect = { x: 0, y: 0, w: 0, h: 0 };

function hudSafeTop() { return window.innerWidth < 768 ? 56 : 24; }               // 物件與購物籃的上緣（貼紙按鈕可蓋在籃子上方）
function canvasBaseHeight() { return Math.max(window.innerWidth < 768 ? 520 : 480, window.innerHeight - document.querySelector("header.top-bar").offsetHeight); }   // 與 CSS 的 #view-canvas 高度一致

function layoutBasket() {
  const stage = document.getElementById("view-canvas");
  const img = document.getElementById("basket");
  const top = hudSafeTop();
  const availW = stage.clientWidth - 8;
  const availH = canvasBaseHeight() - top - BASKET_BOTTOM_GAP; // 購物籃完整落在畫布內，底部不會被畫面邊緣切掉
  const landscape = availW / availH > 1;
  const ratio = landscape ? BASKET_RATIO : 1 / BASKET_RATIO;
  const src = landscape ? "images/basket-01.png" : "images/basket-02.png";
  if (img.getAttribute("src") !== src) img.setAttribute("src", src);

  const w = Math.min(availW, availH * ratio);
  const h = w / ratio;
  basketRect = { x: (stage.clientWidth - w) / 2, y: top + Math.max(0, (availH - h) / 2), w, h };
  Object.assign(img.style, { left: basketRect.x + "px", top: basketRect.y + "px", width: w + "px", height: h + "px" });
}

/* 頁首（貼紙列 + 跑馬燈）高度會隨尺寸改變：同步給畫布使用 */
function layoutChrome() {
  document.documentElement.style.setProperty("--chrome-h", document.querySelector("header.top-bar").offsetHeight + "px");
}

/**
 * 15. 載入動畫：先顯示 LOADING，圖片載入完成後，所有物件以「定格動畫」（階梯式位移）
 *     從網站外圍往內集中，落進購物籃
 */
function prepareIntro() {
  const stage = document.getElementById("view-canvas");
  const W = stage.clientWidth;
  const H = stage.clientHeight;
  const R = Math.hypot(W, H) * 0.75;
  document.getElementById("scatter-stage").classList.add("intro");

  draggableElements.forEach((item) => {
    const angle = Math.random() * Math.PI * 2;
    item.fx = item.x;
    item.fy = item.y;
    item.el.style.transform = `translate3d(${W / 2 + Math.cos(angle) * R - item.el.offsetWidth / 2}px, ${H / 2 + Math.sin(angle) * R}px, 0)`;
    setTilt(item, randomTilt(40));
  });
}

function flyIn() {
  const stage = document.getElementById("scatter-stage");
  void stage.offsetWidth; // 強制重排，確保起點先套用
  draggableElements.forEach((item, i) => {
    item.el.style.transitionDelay = `${i * 0.07}s`;
    item.el.classList.add("is-stopmo");
    item.x = item.fx;
    item.y = item.fy;
    applyTransform(item);
    setTilt(item, item.tilt);
  });
  setTimeout(() => {
    draggableElements.forEach((item) => {
      item.el.classList.remove("is-stopmo");
      item.el.style.transitionDelay = "";
    });
    stage.classList.remove("intro");
  }, 1100 + draggableElements.length * 70 + 200);
}

function runIntro() {
  const loader = document.getElementById("loader");
  const num = document.getElementById("loader-num");
  const urls = [...PROJECTS.map((p) => p.img), "images/basket-01.png", "images/basket-02.png"];
  let loaded = 0;

  const loads = urls.map((url) => new Promise((resolve) => {
    const img = new Image();
    img.onload = img.onerror = () => { loaded++; num.textContent = Math.round((loaded / urls.length) * 100); resolve(); };
    img.src = url;
  }));
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  Promise.race([Promise.all(loads), wait(6000)])
    .then(() => wait(1200)) // 至少顯示 1.2 秒，讓載入動畫看得到
    .then(() => {
      num.textContent = 100;
      loader.classList.add("leave");
      flyIn();
      setTimeout(() => loader.remove(), 900);
    });
}

/**
 * 16. 頁面轉場：半透明螢光色塊 + 巨大螢光頁名，色塊蓋住畫面時才切換內容
 */
const VIEW_TITLES = {
  canvas: ["BASKET", "臭臭籃子"],
  archive: ["INDEX", "作品清單"],
  about: ["INFO", "關於與經歷"],
  contact: ["MSG", "聯絡與留言"]
};
let wipeBusy = false;

function switchView(viewName) {
  if (wipeBusy || document.body.dataset.view === viewName) return;
  wipeBusy = true;
  const wipe = document.getElementById("wipe");
  wipe.querySelector(".wipe-en").textContent = VIEW_TITLES[viewName][0];
  wipe.querySelector(".wipe-zh").textContent = VIEW_TITLES[viewName][1];
  wipe.classList.remove("go");
  void wipe.offsetWidth;
  wipe.classList.add("go");
  setTimeout(() => showView(viewName), 480);
  setTimeout(() => { wipe.classList.remove("go"); wipeBusy = false; }, 1250);
}

/**
 * 17. 復古錄音機：點擊播放隨機音樂、音符從錄音機飄出；再次點擊停止
 *     ★ 之後要換成你的音樂：把音樂檔放進 audio/ 資料夾，並修改下方 PLAYLIST（共 10 首）
 *       目前的 track-01 ~ track-10 只是預留用的隨機小曲。
 */
const PLAYLIST = [
  { title: "Drake-Rich Baby Daddy", src: "audio/Drake - Rich Baby Daddy (Audio) ft. Sexyy Red, SZA - DrakeVEVO.mp3" },
  { title: "3OH!3-RICHMAN", src: "audio/3OH!3 - RICHMAN [AUDIO] - photofinishrecords.mp3" },
  { title: "ADÉLA-Nicole Kidman", src: "audio/ADÉLA - Nicole Kidman - AdelaMusicVEVO.mp3" },
  { title: "Walk off the Earth-Bet On Me", src: "audio/Bet On Me (Lyric Video) - Walk off the Earth Ft. D Smoke - Walk off the Earth.mp3" },
  { title: "LITTLE 4N-CHEVY PAINT!", src: "audio/CHEVY PAINT! - LITTLE 4N.mp3" },
  { title: "Glass Animals-Tangerine", src: "audio/Glass Animals - Tangerine (Official Video) - GlassAnimalsVEVO.mp3" },
  { title: "Childish Gambino-Les", src: "audio/Les - Childish Gambino.mp3" },
  { title: "Marc Indigo-boy for the weekend", src: "audio/marc indigo - boy for the weekend (official lyric video) - marc indigo.mp3" },
  { title: "Omar Rudberg-It Takes A Fool To Remain Sane", src: "audio/Omar Rudberg - It Takes A Fool To Remain Sane (Audio) - TEN Music Group.mp3" },
  { title: "Post Malone-Sunflower (Remix)", src: "audio/Sunflower (Remix) - Post Malone.mp3" },
  { title: "Michael Jackson-Billie Jean", src: "audio/Billie Jean - Michael Jackson.mp3" },
  { title: "Gorillaz-Feel Good Inc.", src: "audio/Gorillaz - Feel Good Inc. - Minimal Sounds.mp3" },
  { title: "Raver's Nature-Hands up Ravers!.", src: "audio/Hands up Ravers! - Raver's Nature.mp3" },
  { title: "Rin-I'm a Fighter.", src: "audio/I'm a Fighter - Rin.mp3" },
  { title: "Sidney Gish-Impostor Syndrome.", src: "audio/Impostor Syndrome - Sidney Gish.mp3" },
  { title: "RAYE-WHERE IS MY HUSBAND!", src: "audio/RAYE - WHERE IS MY HUSBAND! (Official Music Video) - RAYE.mp3" },
  { title: "Bruno Mars-That's What I Like.", src: "audio/That's What I Like- Bruno Mars (Audio Oficial) - Andrea Rojo.mp3" },
  { title: "The Weeknd-Die For You.", src: "audio/The Weeknd, Ariana Grande - Die For You (Remix ／ Lyric Video) - TheWeekndVEVO.mp3" },
  { title: "Pandora-Trust Me.", src: "audio/Trust Me - Pandora.mp3" },
  { title: "Joey Valence & Brae-OK.", src: "audio/Joey Valence & Brae - OK (Visualizer) - Joey Valence & Brae.mp3" },
];
const NOTE_COLORS = ["#ebed04", "#f8979c", "#6bb808", "#ebdad2", "#108dfc"];

const player = new Audio();
player.volume = 0.6;
let isPlaying = false;
let lastTrackIndex = -1;
let noteTimer = null;

/* 隨機挑一首，且不會連續兩次挑到同一首 */
function pickRandomTrack() {
  let index;
  do {
    index = Math.floor(Math.random() * PLAYLIST.length);
  } while (PLAYLIST.length > 1 && index === lastTrackIndex);
  lastTrackIndex = index;
  return PLAYLIST[index];
}

function playRandomTrack() {
  const track = pickRandomTrack();
  player.src = track.src;
  player.play()
    .then(() => showToast(`♪ NOW PLAYING: ${track.title}`))
    .catch((err) => {
      if (err.name === "AbortError") return; // 快速連點造成的中斷，忽略
      stopMusic();
      showToast(`找不到音樂ㄟ：${track.src}`);
    });
}

function startMusic() {
  isPlaying = true;
  const btn = document.getElementById("cassette");
  btn.classList.add("playing");
  btn.setAttribute("aria-pressed", "true");
  playRandomTrack();
  spawnNote();
  noteTimer = setInterval(spawnNote, 420);
}

function stopMusic() {
  isPlaying = false;
  player.pause();
  clearInterval(noteTimer);
  const btn = document.getElementById("cassette");
  btn.classList.remove("playing");
  btn.setAttribute("aria-pressed", "false");
  showToast("♪ MUSIC OFF");
}

function toggleCassette() {
  if (isPlaying) stopMusic();
  else startMusic(); // 每次重新播放都會再隨機挑一首
}

player.addEventListener("ended", () => { if (isPlaying) playRandomTrack(); }); // 播完自動換下一首隨機曲

/* 音符：從錄音機上方飄出、左右搖擺後淡出 */
function spawnNote() {
  const box = document.getElementById("cassette-notes");
  const note = document.createElement("span");
  note.className = "note";
  note.textContent = ["♪", "♫", "♬", "♩"][Math.floor(Math.random() * 4)];
  note.style.left = (Math.random() * 60 - 40) + "px";
  note.style.setProperty("--dx", -(120 + Math.random() * 150) + "px");   // 一律往左飄
  note.style.setProperty("--dy", -(90 + Math.random() * 80) + "px");     // 同時微微上升
  note.style.setProperty("--rot", (Math.random() * 60 - 30) + "deg");
  note.style.setProperty("--c", NOTE_COLORS[Math.floor(Math.random() * NOTE_COLORS.length)]);
  box.appendChild(note);
  setTimeout(() => note.remove(), 2700);
}
