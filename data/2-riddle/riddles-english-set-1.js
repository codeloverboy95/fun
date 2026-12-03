/* ==========================================================================
   RIDDLES BATCH 1
   ========================================================================== */
window.RAW_DATA = window.RAW_DATA || { jokes: [], riddles: [], images: [] };

(function () {
  const CAT = window.CONFIG?.categories?.riddles || {};
  const TAG = window.CONFIG?.tags || {};

  window.RAW_DATA.riddles.push(

{
title: "Two Tired Cycle",
category: CAT.ENGLISH,
tags: [TAG.FUNNY],
text: 
`
Why did the bicycle fall over?
`,

answer: "Because it was two tired.",
note: "'Two tired' শুনতে 'too tired' (খুব ক্লান্ত)-এর মতো—এই শব্দখেলার ওপর জোকসটি।"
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

answer: "খেজুর গাছ থেকে রস পড়া — গাছে দড়ি/হাঁড়ি বেঁধে কাটা অংশে নলি বসানো হলে তাতে রস জমে।",
note: "গরু দুধ দোয়ানোর সময় গরুর দুই পায়ের মাঝখানে বসে কাজটি করতে হয়।"
}



  );
})();