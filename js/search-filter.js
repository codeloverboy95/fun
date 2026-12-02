/* ==========================================================================
   BANGLA SPELLING NORMALIZER & FILTER
   ========================================================================== */
function normalizeBangla(str) {
  return (str || "")
    .toLowerCase()
    .normalize("NFC")
    .replace(/ঁ/g, "")
    .replace(/ণ/g, "ন")
    .replace(/[শষ]/g, "স")
    .replace(/[ড়ঢ়]/g, "র")
    .replace(/ী/g, "ি")
    .replace(/ূ/g, "ু")
    .replace(/ো/g, "ু")
    .replace(/\s+/g, " ")
    .trim();
}

function filterItems(items, { category, allLabel, tag, query }) {
  const q = normalizeBangla(query);

  return items.filter((item) => {
    const okCat = category === allLabel || item.category === category;
    const okTag = !tag || (item.tags && item.tags.includes(tag));
    if (!q) return okCat && okTag;

    const inTitle = normalizeBangla(item.title).includes(q);
    const inCat = normalizeBangla(item.category).includes(q);
    const inTags = (item.tags || []).some((t) => normalizeBangla(t).includes(q));
    return okCat && okTag && (inTitle || inCat || inTags);
  });
}