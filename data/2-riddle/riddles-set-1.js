/* ==========================================================================
   RIDDLES BATCH 1
   ========================================================================== */
window.RAW_DATA = window.RAW_DATA || { jokes: [], riddles: [], images: [] };

(function () {
  const CAT = window.CONFIG?.categories?.riddles || {};
  const TAG = window.CONFIG?.tags || {};

  window.RAW_DATA.riddles.push(
    {
      id: "rd_01",
      title: "শুকাতে দিলে ভেজে",
      category: CAT.BRAIN,
      tags: [TAG.EASY, TAG.BRAIN],
      text: `কোন জিনিস রোদে শুকাতে দিলে নিজেই ভিজে যায়?`,
      answer: "গামছা বা তোয়ালে"
    },
    {
      id: "rd_02",
      title: "বারো কুড়ি চোখ",
      category: CAT.VILLAGE,
      tags: [TAG.FRUIT, TAG.VILLAGE],
      text: `এক গাছে এক বুড়ি,
চোখ আছে তার বারো কুড়ি।
বলো তো কী?`,
      answer: "আনারস"
    }
  );
})();