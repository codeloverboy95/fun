/* ==========================================================================
   CARD BUILDER, SINGLE-LINE META BAR & CLEAN COPY FEEDBACK
   ========================================================================== */
const toastEl = document.getElementById("toast");
const lightboxEl = document.getElementById("lightbox");
const lightboxImgEl = document.getElementById("lightbox-img");
const closeLightboxBtn = document.getElementById("close-lightbox");
let toastTimer = null;

function showToast(msg = "কপি হয়েছে") {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 1500);
}

function flashCopiedButton(btn, defaultLabel = "কপি") {
  if (!btn) return;
  btn.textContent = "✓ কপি হয়েছে";
  btn.classList.add("is-copied");
  clearTimeout(btn._copyTimer);
  btn._copyTimer = setTimeout(() => {
    btn.textContent = defaultLabel;
    btn.classList.remove("is-copied");
  }, 1500);
}

async function copyExact(raw, btn, defaultLabel = "কপি") {
  try {
    await navigator.clipboard.writeText(raw);
  } catch (_) {
    const ta = document.createElement("textarea");
    ta.value = raw;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  }
  flashCopiedButton(btn, defaultLabel);
  showToast("কপি হয়েছে");
}

function openLightbox(src) {
  lightboxImgEl.src = src;
  lightboxEl.classList.remove("is-hidden");
}

closeLightboxBtn.onclick = () => lightboxEl.classList.add("is-hidden");
lightboxEl.onclick = (e) => {
  if (e.target === lightboxEl) lightboxEl.classList.add("is-hidden");
};

function renderCardHeader(title, category, mode, tags) {
  const tagsHtml = (tags || [])
    .map((t) => `<button type="button" class="tag-btn" data-tag="${t}">#${t}</button>`)
    .join("");

  const catBadge = category
    ? `<span class="cat-mini ${mode}">${category}</span>`
    : "";

  return `
    <div class="card-header">
      <div class="card-meta-line">
        ${catBadge}
        ${tagsHtml}
      </div>
      <h2 class="card-title"></h2>
    </div>
  `;
}

function buildImageCard(entry) {
  const el = document.createElement("article");
  el.className = "card";
  el.id = `card-${entry.id}`;

  el.innerHTML = `
    ${renderCardHeader(entry.title, entry.category, "images", entry.tags)}
    <div class="meme-frame">
      <img class="meme-img" src="${entry.image}" alt="${entry.title}" loading="lazy" />
      ${entry.caption ? `<p class="meme-caption"></p>` : ""}
    </div>
    <div class="card-footer-actions">
      ${entry.caption ? `<button type="button" class="btn-copy-clean copy-cap-btn">ক্যাপশন কপি</button>` : ""}
      <a href="${entry.image}" download="${entry.id}.jpg" target="_blank" class="btn-copy-clean">সেভ</a>
    </div>
  `;

  el.querySelector(".card-title").textContent = entry.title;

  if (entry.caption) {
    const capBtn = el.querySelector(".copy-cap-btn");
    el.querySelector(".meme-caption").textContent = entry.caption;
    capBtn.onclick = () => copyExact(entry.caption, capBtn, "ক্যাপশন কপি");
  }
  el.querySelector(".meme-img").onclick = () => openLightbox(entry.image);
  return el;
}

function buildTextCard(entry, mode) {
  const el = document.createElement("article");
  el.className = "card";
  el.id = `card-${entry.id}`;

  const cleanText = String(entry.text || "").replace(/^\n+|\n+$/g, "");
  const cleanAnswer = String(entry.answer || "").trim();
  const cleanNote = String(entry.note || "").trim();

  const ansHtml = cleanAnswer
    ? `<div class="answer-box">
         <div class="answer-head">
           <button type="button" class="btn-reveal reveal-ans-btn">উত্তর দেখুন</button>
           <button type="button" class="btn-copy-clean copy-ans-btn is-hidden">উত্তর কপি</button>
         </div>
         <div class="answer-text is-hidden"></div>
       </div>`
    : "";

  const noteHtml = cleanNote
    ? `<div class="note-box">
         <div class="note-head">
           <button type="button" class="btn-reveal-note reveal-note-btn">নোট দেখুন</button>
           <button type="button" class="btn-copy-clean copy-note-btn is-hidden">নোট কপি</button>
         </div>
         <div class="note-text is-hidden"></div>
       </div>`
    : "";

  el.innerHTML = `
    ${renderCardHeader(entry.title, entry.category, mode, entry.tags)}
    <div class="card-body"></div>
    <div class="card-footer-actions">
      <button type="button" class="btn-copy-clean copy-main-btn">কপি</button>
    </div>
    ${ansHtml}
    ${noteHtml}
  `;

  el.querySelector(".card-title").textContent = entry.title;
  const mainCopyBtn = el.querySelector(".copy-main-btn");
  el.querySelector(".card-body").textContent = cleanText;
  mainCopyBtn.onclick = () => copyExact(cleanText, mainCopyBtn, "কপি");

  if (cleanAnswer) {
    const ansEl = el.querySelector(".answer-text");
    const ansCopyBtn = el.querySelector(".copy-ans-btn");
    ansEl.textContent = cleanAnswer;

    el.querySelector(".reveal-ans-btn").onclick = (e) => {
      ansEl.classList.remove("is-hidden");
      ansCopyBtn.classList.remove("is-hidden");
      e.target.classList.add("is-hidden");
    };

    ansCopyBtn.onclick = () => copyExact(cleanAnswer, ansCopyBtn, "উত্তর কপি");
  }

  if (cleanNote) {
    const noteEl = el.querySelector(".note-text");
    const noteCopyBtn = el.querySelector(".copy-note-btn");
    noteEl.textContent = cleanNote;

    el.querySelector(".reveal-note-btn").onclick = (e) => {
      noteEl.classList.remove("is-hidden");
      noteCopyBtn.classList.remove("is-hidden");
      e.target.classList.add("is-hidden");
    };

    noteCopyBtn.onclick = () => copyExact(cleanNote, noteCopyBtn, "নোট কপি");
  }

  return el;
}

function createFeedCard(entry, mode, onTagClick) {
  const card = mode === "images" ? buildImageCard(entry) : buildTextCard(entry, mode);
  card.querySelectorAll(".tag-btn").forEach((btn) => {
    btn.onclick = () => onTagClick(btn.dataset.tag);
  });
  return card;
}