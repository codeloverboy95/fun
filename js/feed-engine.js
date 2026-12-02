/* ==========================================================================
   CHUNKED FEED RENDERER & SMOOTH JUMP SCROLL
   ========================================================================== */
const stageEl = document.getElementById("stage");
const FEED_CHUNK_SIZE = 8;
let feedObserver = null;

function disconnectFeedObserver() {
  if (feedObserver) {
    feedObserver.disconnect();
    feedObserver = null;
  }
}

function attachSentinel(footerEl, onMore) {
  disconnectFeedObserver();
  if (!footerEl || !("IntersectionObserver" in window)) return;

  feedObserver = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) onMore();
    },
    { rootMargin: "220px" }
  );
  feedObserver.observe(footerEl);
}

function renderFeedFooter(state, onMore) {
  document.getElementById("feed-footer")?.remove();
  const remaining = state.visibleItems.length - state.renderedCount;
  if (!state.visibleItems.length) return;

  const footer = document.createElement("div");
  footer.id = "feed-footer";
  footer.className = "feed-footer";

  if (remaining > 0) {
    const step = Math.min(FEED_CHUNK_SIZE, remaining);
    footer.innerHTML = `
      <button type="button" id="load-more-btn" class="btn-load-more">আরও ${step}টি দেখুন (${remaining}টি বাকি)</button>
      <div class="feed-status">${state.renderedCount} / ${state.visibleItems.length}টি দেখানো হচ্ছে</div>`;
    stageEl.appendChild(footer);
    document.getElementById("load-more-btn").onclick = onMore;
    attachSentinel(footer, onMore);
  } else {
    footer.innerHTML = `<div class="feed-status">সব ${state.visibleItems.length}টি দেখানো হয়েছে ✨</div>`;
    stageEl.appendChild(footer);
  }
}

function appendFeedChunk(state, onTagClick, onMore) {
  if (state.renderedCount >= state.visibleItems.length) return renderFeedFooter(state, onMore);

  document.getElementById("feed-footer")?.remove();
  const limit = Math.min(state.renderedCount + FEED_CHUNK_SIZE, state.visibleItems.length);
  const frag = document.createDocumentFragment();

  for (let i = state.renderedCount; i < limit; i++) {
    frag.appendChild(createFeedCard(state.visibleItems[i], state.mode, onTagClick));
  }

  stageEl.appendChild(frag);
  state.renderedCount = limit;
  renderFeedFooter(state, onMore);
}

function resetAndRenderFeed(state, onTagClick, onMore) {
  disconnectFeedObserver();
  state.renderedCount = 0;

  if (!state.visibleItems.length) {
    stageEl.innerHTML = `<div class="empty-msg">এই ফিল্টারে কিছু পাওয়া যায়নি।</div>`;
    return;
  }

  stageEl.innerHTML = "";
  appendFeedChunk(state, onTagClick, onMore);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function jumpToFeedCard(id, state, onTagClick, onMore) {
  const idx = state.visibleItems.findIndex((i) => i.id === id);
  if (idx === -1) return;

  while (state.renderedCount <= idx && state.renderedCount < state.visibleItems.length) {
    appendFeedChunk(state, onTagClick, onMore);
  }

  const card = document.getElementById(`card-${id}`);
  if (card) {
    card.scrollIntoView({ behavior: "smooth", block: "start" });
    card.classList.add("is-highlighted");
    setTimeout(() => card.classList.remove("is-highlighted"), 1300);
  }
}