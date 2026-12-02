/* ==========================================================================
   APP STATE WIRING & INITIAL BOOT
   ========================================================================== */
const resetBtn = document.getElementById("reset-filters");

const appState = {
  mode: "jokes",
  category: "",
  tags: [],
  activeId: null,
  visibleItems: [],
  renderedCount: 0
};

function handleLoadMore() {
  appendFeedChunk(appState, handleTagSelect, handleLoadMore);
}

function handleTagSelect(tag) {
  const exists = appState.tags.includes(tag);
  appState.tags = exists
    ? appState.tags.filter((t) => t !== tag)
    : [...appState.tags, tag];
  appState.activeId = null;
  updateApp(true);
}

function handleJump(id) {
  appState.activeId = id;
  renderSidebarList(appState.visibleItems, appState.activeId, handleJump);
  jumpToFeedCard(id, appState, handleTagSelect, handleLoadMore);
}

function updateApp(resetFeed = false) {
  const { items, allLabel } = getModeData(appState.mode);
  appState.visibleItems = filterByCategoryAndTags(items, {
    category: appState.category,
    allLabel,
    tags: appState.tags
  });

  syncTopbarTitle(appState.mode, appState.category);
  renderCategories(appState, (cat) => {
    appState.category = cat;
    appState.activeId = null;
    updateApp(true);
  });
  renderQuickTags(appState, handleTagSelect);
  updateFilterBanner(appState);
  renderSidebarList(appState.visibleItems, appState.activeId, handleJump);

  if (resetFeed) resetAndRenderFeed(appState, handleTagSelect, handleLoadMore);
  else renderFeedFooter(appState, handleLoadMore);
}

function switchAppMode(nextMode) {
  appState.mode = nextMode;
  appState.category = getModeData(nextMode).allLabel;
  appState.tags = [];
  appState.activeId = null;
  syncModeButtons(nextMode, appState.category);
  updateApp(true);
}

openDrawerBtn.onclick = toggleDrawer;
closeDrawerBtn.onclick = closeDrawer;
backdrop.onclick = closeDrawer;
modeButtons.forEach((b) => (b.onclick = () => switchAppMode(b.dataset.mode)));
resetBtn.onclick = () => {
  appState.tags = [];
  appState.activeId = null;
  updateApp(true);
};

(async () => {
  stageEl.innerHTML = `<div class="empty-msg">লোড হচ্ছে...</div>`;
  await loadAllDataOnce();
  switchAppMode("jokes");
})();