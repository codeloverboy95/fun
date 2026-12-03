/* ==========================================================================
   RIDDLES BATCH 1
   ========================================================================== */
window.RAW_DATA = window.RAW_DATA || { jokes: [], riddles: [], images: [] };

(function () {
  const CAT = window.CONFIG?.categories?.riddles || {};
  const TAG = window.CONFIG?.tags || {};

  window.RAW_DATA.riddles.push(

{
title: "লাজের কাজ",
category: CAT.VILLAGE,
tags: [TAG.VILLAGE, TAG.FUNNY],
text: 
`
জামাই এল কাজে
বলতে পারিনা লাজে,
আমার একটু কাজ আছে দুই ঠ্যাঙয়ের মাঝে।
`,

answer: "গরুর দুধ দোহানোর কাজ",
note: "গরু দুধ দোয়ানোর সময় গরুর দুই পায়ের মাঝখানে বসে কাজটি করতে হয়।"
}

,

{
title: "ভিতরে পড়েছে পানি",
category: CAT.VILLAGE,
tags: [TAG.VILLAGE, TAG.FUNNY, TAG.TWIST],
text: `
দৌড়িয়ে গিয়ে জড়িয়ে ধরে করছে টানাটানি,
মধ্যখানে ঢুকিয়ে দিয়েছে, ভিতরে পড়েছে পানি।
`,

answer: "খেজুর গাছ থেকে রস পড়া",
note: "গাছে দড়ি/হাঁড়ি বেঁধে কাটা অংশে নলি বসানো হলে তাতে রস জমে।"
}



  );
})();