/* ==========================================================================
   FUNNY IMAGES BATCH 1
   ========================================================================== */
window.RAW_DATA = window.RAW_DATA || { jokes: [], riddles: [], images: [] };

(function () {
  const CAT = window.CONFIG?.categories?.images || {};
  const TAG = window.CONFIG?.tags || {};

  window.RAW_DATA.images.push(
    {
      id: "img_01",
      title: "সোমবার সকালের অবস্থা",
      category: CAT.MEME,
      tags: [TAG.MEME, TAG.BOSS],
      image: "https://placehold.co/600x400/1b202d/f4b942?text=Monday+Morning+Mood",
      caption: `রবিবার রাতে: কাল থেকে একদম রুটিন মেনে চলব!
সোমবার সকালে: আর ৫ মিনিট ঘুমাই... 😴`
    }
  );
})();