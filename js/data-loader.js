/* ==========================================================================
   BATCH FILE LOADER, AUTO ID GENERATOR & TAG/CATEGORY CLEANER
   ========================================================================== */
window.RAW_DATA = window.RAW_DATA || { jokes: [], riddles: [], images: [] };
let loadPromise = null;
let currentBatchTag = "b0";
let itemSeq = 0;

function cleanTags(tags) {
  if (!Array.isArray(tags)) return [];
  return [
    ...new Set(
      tags
        .filter((t) => typeof t === "string")
        .map((t) => t.trim())
        .filter(Boolean)
    )
  ];
}

function makeBatchPrefix(filePath) {
  const cleanName = String(filePath || "data")
    .split("/")
    .pop()
    .replace(/\.js$/i, "")
    .replace(/[^a-zA-Z0-9_-]/g, "_");
  return cleanName || "batch";
}

function generateAutoId(mode) {
  itemSeq += 1;
  const modeShort = { jokes: "jk", riddles: "rd", images: "img" }[mode] || "item";
  return `${modeShort}_${currentBatchTag}_${itemSeq}`;
}

function injectScript(src, mode) {
  return new Promise((resolve) => {
    currentBatchTag = makeBatchPrefix(src);
    const beforeLen = (window.RAW_DATA[mode] || []).length;

    const s = document.createElement("script");
    s.src = src;
    s.async = false;
    s.onload = () => {
      const list = window.RAW_DATA[mode] || [];
      for (let i = beforeLen; i < list.length; i++) {
        if (!list[i].id || !String(list[i].id).trim()) {
          list[i].id = generateAutoId(mode);
        }
      }
      resolve(true);
    };
    s.onerror = () => {
      console.warn("Could not load file:", src);
      resolve(false);
    };
    document.body.appendChild(s);
  });
}

async function loadAllDataOnce() {
  if (loadPromise) return loadPromise;

  const filesByType = window.CONFIG.allData;

  loadPromise = (async () => {
    for (const mode of ["jokes", "riddles", "images"]) {
      const files = filesByType[mode] || [];
      for (const file of files) {
        await injectScript(file, mode);
      }

      const list = window.RAW_DATA[mode] || [];
      window.RAW_DATA[mode] = list.map((item) => ({
        id: String(item.id || generateAutoId(mode)),
        title: item.title || "শিরোনামহীন",
        category: typeof item.category === "string" && item.category.trim() ? item.category.trim() : "সাধারণ",
        tags: cleanTags(item.tags),
        text: item.text || "",
        answer: item.answer || "",
        note: typeof item.note === "string" ? item.note.trim() : "", // <-- এই লাইনটি যোগ করো
        image: item.image || "",
        caption: item.caption || ""
      }));
    }

    return window.RAW_DATA;
  })();

  return loadPromise;
}