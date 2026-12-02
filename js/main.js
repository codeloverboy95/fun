/* ==========================================================================
   MAIN APP CONTROLLER
   ========================================================================== */
const drawer = document.getElementById("drawer");
const backdrop = document.getElementById("drawer-backdrop");
const openDrawerBtn = document.getElementById("open-drawer");
const closeDrawerBtn = document.getElementById("close-drawer");

const modeButtons = document.querySelectorAll(".mode-btn");
const categoryBox = document.getElementById("category-box");
const listHeading = document.getElementById("list-heading");
const listCount = document.getElementById("list-count");
const itemList = document.getElementById("item-list");

const searchBox = document.getElementById("search-box");
const randomPickBtn = document.getElementById("random-pick");
const quickTagsEl = document.getElementById("quick-tags");
const filterBanner = document.getElementById("filter-banner");
const filterLabel = document.getElementById("filter-label");
const resetFiltersBtn = document.getElementById("reset-filters");

const stage = document.getElementById("stage");
const toast = document.getElementById("toast");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeLightboxBtn = document.getElementById("close-lightbox");

let currentMode = "jokes";
let currentCategory = "";
let currentTag = "";
let currentQuery = "";
let activeId = null;
let visibleItems = [];
let toastTimer = null;

function isMobile() {
  return window.innerWidth <= 820;
}

function toggleDrawer() {
  if (isMobile()) {
    drawer.classList.toggle("open");
    backdrop.classList.toggle("open");
    document.body.classList.toggle("no-scroll");
  } else {
    document.body.classList.toggle("drawer-collapsed");
  }
}

function closeDrawer() {
  drawer.classList.remove("open");
  backdrop.classList.remove("open");
  document.body.classList.remove("no-scroll");
}

function showToast(msg = "হুবহু কপি হয়েছে!") {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

async function copyExact(raw) {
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
  showToast("হুবহু কপি হয়েছে!");
}

function getModeData() {
  const defaultCats = {
    jokes: { ALL: "সব জোকস" },
    riddles: { ALL: "সব ধাঁধা" },
    images: { ALL: "সব ছবি" }
  };

  const allCategories = window.CONFIG?.categories || defaultCats;
  const cfgCats = allCategories[currentMode] || defaultCats[currentMode];
  const rawItems = window.RAW_DATA?.[currentMode] || [];

  const catSet = new Set(Object.values(cfgCats));
  rawItems.forEach((item) => {
    if (item.category) catSet.add(item.category);
  });
  const cats = Array.from(catSet);

  const headings = {
    jokes: "জোকসের তালিকা",
    riddles: "ধাঁধার তালিকা",
    images: "ইমেজ তালিকা"
  };

  return {
    items: rawItems,
    categories: cats,
    allLabel: cats[0] || "সব",
    heading: headings[currentMode] || "তালিকা"
  };
}

function setMode(nextMode) {
  currentMode = nextMode;
  const { allLabel, heading } = getModeData();
  currentCategory = allLabel;
  currentTag = "";
  activeId = null;

  modeButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.mode === currentMode);
  });
  listHeading.textContent = heading;

  refreshView();
}

function renderCategories() {
  const { items, categories, allLabel } = getModeData();

  categoryBox.innerHTML = categories
    .map((cat) => {
      const count = cat === allLabel ? items.length : items.filter((i) => i.category === cat).length;
      const activeCls = currentCategory === cat ? `active ${currentMode}-cat` : "";
      return `
        <button type="button" class="cat-btn ${activeCls}" data-cat="${cat}">
          <span>${cat}</span>
          <span>${count}</span>
        </button>`;
    })
    .join("");

  categoryBox.querySelectorAll(".cat-btn").forEach((btn) => {
    btn.onclick = () => {
      currentCategory = btn.dataset.cat;
      refreshView();
    };
  });
}

function renderQuickTags() {
  const { items } = getModeData();
  const uniqueTags = [...new Set(items.flatMap((i) => i.tags || []))];

  if (!uniqueTags.length) {
    quickTagsEl.classList.add("is-hidden");
    return;
  }

  quickTagsEl.classList.remove("is-hidden");
  quickTagsEl.innerHTML = uniqueTags
    .map(
      (tag) => `
      <button type="button" class="q-tag ${currentTag === tag ? "active" : ""}" data-tag="${tag}">
        #${tag}
      </button>`
    )
    .join("");

  quickTagsEl.querySelectorAll(".q-tag").forEach((btn) => {
    btn.onclick = () => {
      currentTag = currentTag === btn.dataset.tag ? "" : btn.dataset.tag;
      refreshView();
    };
  });
}

function updateFilterBanner() {
  const { allLabel } = getModeData();
  const parts = [];
  if (currentCategory !== allLabel) parts.push(`ক্যাটাগরি: ${currentCategory}`);
  if (currentTag) parts.push(`ট্যাগ: #${currentTag}`);
  if (currentQuery) parts.push(`খোঁজ: "${currentQuery}"`);

  if (parts.length) {
    filterLabel.textContent = parts.join(" | ");
    filterBanner.classList.remove("is-hidden");
  } else {
    filterBanner.classList.add("is-hidden");
  }
}

function renderItemList() {
  listCount.textContent = visibleItems.length;

  if (!visibleItems.length) {
    itemList.innerHTML = `<div class="empty-msg">কিছু পাওয়া যায়নি</div>`;
    return;
  }

  itemList.innerHTML = visibleItems
    .map(
      (item) => `
      <button type="button" class="item-btn ${item.id === activeId ? "active" : ""}" data-id="${item.id}">
        ${item.title}
      </button>`
    )
    .join("");

  itemList.querySelectorAll(".item-btn").forEach((btn) => {
    btn.onclick = () => {
      openEntry(btn.dataset.id);
      if (isMobile()) closeDrawer();
    };
  });
}

function openEntry(id) {
  const entry = visibleItems.find((i) => i.id === id);
  if (!entry) return;

  activeId = id;
  renderItemList();

  const idx = visibleItems.findIndex((i) => i.id === id);
  const prev = visibleItems[idx - 1];
  const next = visibleItems[idx + 1];

  const tagsHtml = (entry.tags || [])
    .map((tag) => `<button type="button" class="tag-btn" data-tag="${tag}">#${tag}</button>`)
    .join("");

  if (currentMode === "images") {
    stage.innerHTML = `
      <article class="card">
        <div class="card-top">
          <span class="pill-cat images">${entry.category}</span>
          <div class="action-group">
            ${entry.caption ? `<button type="button" id="copy-caption" class="btn-action">📋 ক্যাপশন কপি</button>` : ""}
            <a href="${entry.image}" download="${entry.id}.jpg" target="_blank" class="btn-action">⬇️ সেভ</a>
          </div>
        </div>

        <h1 class="card-title">${entry.title}</h1>

        <div class="meme-frame">
          <img id="meme-preview" class="meme-img" src="${entry.image}" alt="${entry.title}" />
          ${entry.caption ? `<p id="meme-cap" class="meme-caption"></p>` : ""}
        </div>

        <div class="tag-row">${tagsHtml}</div>

        <div class="pager">
          <button type="button" id="prev-entry" class="btn-icon" ${!prev ? "disabled" : ""}>← আগে</button>
          <button type="button" id="next-entry" class="btn-icon" ${!next ? "disabled" : ""}>পরে →</button>
        </div>
      </article>
    `;

    if (entry.caption) {
      document.getElementById("meme-cap").textContent = entry.caption;
      document.getElementById("copy-caption").onclick = () => copyExact(entry.caption);
    }

    document.getElementById("meme-preview").onclick = () => {
      lightboxImg.src = entry.image;
      lightbox.classList.remove("is-hidden");
    };
  } else {
    const answerBlock = entry.answer
      ? `
        <div class="answer-box">
          <button type="button" id="show-ans" class="btn-reveal">💡 উত্তর দেখুন</button>
          <div id="ans-text" class="answer-text is-hidden"></div>
        </div>`
      : "";

    stage.innerHTML = `
      <article class="card">
        <div class="card-top">
          <span class="pill-cat ${currentMode}">${entry.category}</span>
          <button type="button" id="copy-entry" class="btn-action">📋 কপি</button>
        </div>

        <h1 class="card-title">${entry.title}</h1>
        <div id="entry-body" class="card-body"></div>

        ${answerBlock}

        <div class="tag-row">${tagsHtml}</div>

        <div class="pager">
          <button type="button" id="prev-entry" class="btn-icon" ${!prev ? "disabled" : ""}>← আগে</button>
          <button type="button" id="next-entry" class="btn-icon" ${!next ? "disabled" : ""}>পরে →</button>
        </div>
      </article>
    `;

    document.getElementById("entry-body").textContent = entry.text;
    document.getElementById("copy-entry").onclick = () => copyExact(entry.text);

    if (entry.answer) {
      const ansEl = document.getElementById("ans-text");
      ansEl.textContent = entry.answer;
      document.getElementById("show-ans").onclick = (e) => {
        ansEl.classList.remove("is-hidden");
        e.target.classList.add("is-hidden");
      };
    }
  }

  stage.querySelectorAll(".tag-btn").forEach((b) => {
    b.onclick = () => {
      currentTag = b.dataset.tag;
      refreshView();
    };
  });

  if (prev) document.getElementById("prev-entry").onclick = () => openEntry(prev.id);
  if (next) document.getElementById("next-entry").onclick = () => openEntry(next.id);
}

function refreshView() {
  const { items, allLabel } = getModeData();
  visibleItems = filterItems(items, {
    category: currentCategory,
    allLabel,
    tag: currentTag,
    query: currentQuery
  });

  renderCategories();
  renderQuickTags();
  updateFilterBanner();
  renderItemList();

  if (!visibleItems.length) {
    activeId = null;
    stage.innerHTML = `<div class="empty-msg">এই ফিল্টারে কিছু পাওয়া যায়নি।</div>`;
    return;
  }

  const stillThere = visibleItems.some((i) => i.id === activeId);
  if (!stillThere) {
    openEntry(visibleItems[0].id);
  }
}

/* --- Events --- */
openDrawerBtn.onclick = toggleDrawer;
closeDrawerBtn.onclick = closeDrawer;
backdrop.onclick = closeDrawer;

modeButtons.forEach((btn) => {
  btn.onclick = () => setMode(btn.dataset.mode);
});

searchBox.addEventListener("input", (e) => {
  currentQuery = e.target.value.trim();
  refreshView();
});

resetFiltersBtn.onclick = () => {
  const { allLabel } = getModeData();
  currentCategory = allLabel;
  currentTag = "";
  currentQuery = "";
  searchBox.value = "";
  refreshView();
};

randomPickBtn.onclick = () => {
  if (!visibleItems.length) return;
  const pick = visibleItems[Math.floor(Math.random() * visibleItems.length)];
  openEntry(pick.id);
  if (isMobile()) closeDrawer();
};

closeLightboxBtn.onclick = () => lightbox.classList.add("is-hidden");
lightbox.onclick = (e) => {
  if (e.target === lightbox) lightbox.classList.add("is-hidden");
};

/* --- Boot --- */
(async () => {
  stage.innerHTML = `<div class="empty-msg">লোড হচ্ছে...</div>`;
  await loadAllDataOnce();
  setMode("jokes");
})();