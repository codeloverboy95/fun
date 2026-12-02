/* ==========================================================================
   DRAWER, MODE TABS, CATEGORIES, MULTI-TAG FILTER & SIDEBAR LIST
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
const quickTagsEl = document.getElementById("quick-tags");
const filterBanner = document.getElementById("filter-banner");
const filterLabel = document.getElementById("filter-label");
const topbarTitle = document.getElementById("topbar-title");

function isMobileView() {
  return window.innerWidth <= 820;
}

function toggleDrawer() {
  if (isMobileView()) {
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

function getModeData(mode) {
  const fallback = { jokes: { ALL: "সব জোকস" }, riddles: { ALL: "সব ধাঁধা" }, images: { ALL: "সব ছবি" } };
  const cfgCats = (window.CONFIG?.categories || fallback)[mode] || fallback[mode];
  const rawItems = window.RAW_DATA?.[mode] || [];
  const catSet = new Set(Object.values(cfgCats));

  rawItems.forEach((item) => {
    if (item.category) catSet.add(item.category);
  });

  const headings = { jokes: "জোকসের তালিকা", riddles: "ধাঁধার তালিকা", images: "ইমেজ তালিকা" };
  const topTitles = { jokes: "😂 জোকস", riddles: "🧩 ধাঁধা", images: "🖼️ ইমেজ" };
  const cats = Array.from(catSet);

  return {
    items: rawItems,
    categories: cats,
    allLabel: cats[0] || "সব",
    heading: headings[mode] || "তালিকা",
    topTitle: topTitles[mode] || "হাসির ভুবন"
  };
}

function syncTopbarTitle(mode, category) {
  if (!topbarTitle) return;
  const { topTitle, allLabel } = getModeData(mode);
  const showCat = category && category !== allLabel;
  topbarTitle.textContent = showCat ? `${topTitle} (${category})` : topTitle;
}

function syncModeButtons(activeMode, activeCategory = "") {
  const modeInfo = getModeData(activeMode);
  modeButtons.forEach((btn) => btn.classList.toggle("active", btn.dataset.mode === activeMode));
  listHeading.textContent = modeInfo.heading;
  syncTopbarTitle(activeMode, activeCategory);
}

function renderCategories(state, onSelectCat) {
  const { items, categories, allLabel } = getModeData(state.mode);
  categoryBox.innerHTML = categories
    .map((cat) => {
      const count = cat === allLabel ? items.length : items.filter((i) => i.category === cat).length;
      const cls = state.category === cat ? `active ${state.mode}-cat` : "";
      return `<button type="button" class="cat-btn ${cls}" data-cat="${cat}"><span>${cat}</span><span>${count}</span></button>`;
    })
    .join("");

  categoryBox.querySelectorAll(".cat-btn").forEach((btn) => {
    btn.onclick = () => onSelectCat(btn.dataset.cat);
  });
}

function renderQuickTags(state, onSelectTag) {
  const { items } = getModeData(state.mode);
  const tags = [...new Set(items.flatMap((i) => i.tags || []))];
  const selectedTags = state.tags || [];

  if (!tags.length) return quickTagsEl.classList.add("is-hidden");
  quickTagsEl.classList.remove("is-hidden");
  quickTagsEl.innerHTML = tags
    .map((t) => {
      const isSelected = selectedTags.includes(t);
      return `<button type="button" class="q-tag ${isSelected ? "active" : ""}" data-tag="${t}">#${t}</button>`;
    })
    .join("");

  quickTagsEl.querySelectorAll(".q-tag").forEach((btn) => {
    btn.onclick = () => onSelectTag(btn.dataset.tag);
  });
}

function updateFilterBanner(state) {
  const selectedTags = state.tags || [];
  if (selectedTags.length) {
    filterLabel.textContent = `ট্যাগ: ${selectedTags.map((t) => `#${t}`).join(", ")}`;
    filterBanner.classList.remove("is-hidden");
  } else {
    filterBanner.classList.add("is-hidden");
  }
}

function renderSidebarList(items, activeId, onPickId) {
  listCount.textContent = items.length;
  if (!items.length) {
    itemList.innerHTML = `<div class="empty-msg">কিছু পাওয়া যায়নি</div>`;
    return;
  }

  itemList.innerHTML = items
    .map((i) => `<button type="button" class="item-btn ${i.id === activeId ? "active" : ""}" data-id="${i.id}">${i.title}</button>`)
    .join("");

  itemList.querySelectorAll(".item-btn").forEach((btn) => {
    btn.onclick = () => {
      onPickId(btn.dataset.id);
      if (isMobileView()) closeDrawer();
    };
  });
}

function filterByCategoryAndTags(items, { category, allLabel, tags }) {
  const selected = Array.isArray(tags) ? tags : [];

  return items.filter((item) => {
    const okCat = category === allLabel || item.category === category;
    const itemTags = item.tags || [];
    const okTags = selected.every((t) => itemTags.includes(t));
    return okCat && okTags;
  });
}