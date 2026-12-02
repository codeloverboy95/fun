/* ==========================================================================
   JOKES BATCH 1 (USING CAT & TAG FROM config.js)
   ========================================================================== */
window.RAW_DATA = window.RAW_DATA || { jokes: [], riddles: [], images: [] };

(function () {
  const CAT = window.CONFIG?.categories?.jokes || {};
  const TAG = window.CONFIG?.tags || {};

  window.RAW_DATA.jokes.push(
    {
      id: "jk_01",
      title: "পরীক্ষার খাতায় মহাবিজ্ঞানী",
      category: CAT.STUDY,
      tags: [TAG.STUDENT, TAG.EXAM, TAG.FUNNY],
      text: `শিক্ষক: গাছের নিচে বসেই নিউটন মাধ্যাকর্ষণ বুঝেছিলেন। কী শিখলে?

ছাত্র: স্যার, ক্লাসে বসে কিছু আবিষ্কার হয় না—গাছের নিচে ঘুমাতে হবে! 😂`
    },
    {
      id: "jk_02",
      title: "বসের সাথে ছুটির বাহানা",
      category: CAT.OFFICE,
      tags: [TAG.BOSS, TAG.LEAVE, TAG.OFFICE_LIFE],
      text: `কর্মী: স্যার, কাল ঘরের ময়লা পরিষ্কার করতে ছুটি লাগবে।
বস: ঘরের কাজের জন্য কোনো ছুটি হবে না!
কর্মী: ধন্যবাদ স্যার, জানতাম আপনি বিপদে পাশে থাকবেন! 😎`
    },
    {
      id: "jk_03",
      title: "চায়ের কাপে গল্প",
      category: CAT.ADDA,
      tags: [TAG.FRIEND, TAG.TEA, TAG.ADDA],
      text: `বন্ধু ১: আগে চা খেয়ে মানুষ কবিতা লিখত।
বন্ধু ২: আর এখন চা খেয়ে ক্যাপশন খুঁজে স্ট্যাটাস দেয়! ☕`
    }
  );
})();