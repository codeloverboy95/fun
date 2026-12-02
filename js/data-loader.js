/* ==========================================================================
   BATCH FILE LOADER & SAFE TAG/CATEGORY CLEANER
   ========================================================================== */
window.RAW_DATA = window.RAW_DATA || { jokes: [], riddles: [], images: [] };
let loadPromise = null;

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

function injectScript(src) {
  return new Promise((resolve) => {
    const s = document.createElement("script");
    s.src = src;
    s.async = false;
    s.onload = () => resolve(true);
    s.onerror = () => {
      console.warn("Could not load file:", src);
      resolve(false);
    };
    document.body.appendChild(s);
  });
}

async function loadAllDataOnce() {
  if (loadPromise) return loadPromise;

  const batches = window.CONFIG?.batches || {
    jokes: ["data/jokes-1.js"],
    riddles: ["data/riddles-1.js"],
    images: ["data/images-1.js"]
  };

  const allFiles = [
    ...(batches.jokes || []),
    ...(batches.riddles || []),
    ...(batches.images || [])
  ];

  loadPromise = (async () => {
    for (const file of allFiles) {
      await injectScript(file);
    }

    for (const mode of ["jokes", "riddles", "images"]) {
      const list = window.RAW_DATA[mode] || [];
      window.RAW_DATA[mode] = list.map((item, idx) => ({
        id: item.id || `${mode}_${idx + 1}`,
        title: item.title || "শিরোনামহীন",
        category: typeof item.category === "string" && item.category.trim() ? item.category.trim() : "সাধারণ",
        tags: cleanTags(item.tags),
        text: item.text || "",
        answer: item.answer || "",
        image: item.image || "",
        caption: item.caption || ""
      }));
    }

    return window.RAW_DATA;
  })();

  return loadPromise;
}