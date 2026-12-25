/* ===== SINGLE SOURCE OF TRUTH for dashboard summary cards + Status Board =====
   Daily update: edit ONLY this file. Dashboard home (summary row) and /status/
   both render from STATUS below. When a project is completely finished,
   delete its summary card (see removeWhen) and its status card, add the next
   project, update the date, push this one file. ===== */
/* ===== UPDATE HERE: edit this one list, the page rebuilds itself ===== */
const STATUS = {
 updated: "Updated Fri Dec 25, 2026",
 wins: [
  {big:"5 of 6", label:"📚 Brightwood books approved"},
  {big:"▶️ LIVE", label:"DimmiVU Kids Book 1"},
  {big:"🎬 13", label:"Flow cartoon clips done"}
 ],
 summary: [
  {icon:"📚", title:"Brightwood Print", big:"5 of 6", line:"approved • Book 4 processing • Jan 6 launch", pct:83, removeWhen:"Remove when 6/6 approved AND Jan 6 launch done"},
  {icon:"▶️", title:"DimmiVU Kids", big:"LIVE", line:"channel launched • Book 1 published", pct:80, removeWhen:"Remove when all series launched on channel"},
  {icon:"🎧", title:"Read-Alongs", big:"1 of 6", line:"Book 1 complete • 5 to go in Brightwood", pct:17, removeWhen:"When Brightwood done, move card to next series"},
  {icon:"🎬", title:"Book 1 Cartoon", big:"PAUSED", line:"13 clips done • full narration only", pct:65, removeWhen:"Remove when full-narration cartoon posted"},
  {icon:"🎙️", title:"Narration", big:"1 series left", line:"My Voice, My World • cancel ElevenLabs Jan 11", pct:90, removeWhen:"Remove when My Voice, My World recorded"},
  {icon:"📖", title:"Storybook Reader", big:"LIVE", line:"your checks pending • launch gate ahead", pct:80, removeWhen:"Remove when reader launched"}
 ],
 cards: [
  {icon:"📚", title:"Brightwood Print Books", big:"5 approved — Book 4 still processing", pct:83, items:[
    ["done","Books 1, 2, 3, 5, 6 approved print-only"],
    ["wait","Book 4 The Puzzle Bridge — In Processing"],
    ["date","Launch Jan 6, 2027 — order full set when all 6 ready"],
    ["wait","Fix Book 1–2 dates + Book 2–6 titles when metadata unlocks"],
    ["wait","W-9 + bank details still to do"]]},
  {icon:"▶️", title:"DimmiVU Kids (YouTube)", big:"Channel live — Book 1 published", pct:50, items:[
    ["done","Book 1 read-along live, made-for-kids"],
    ["wait","Book 2 Adventure Fair — your watch-through (9:03)"],
    ["wait","Book 3 Listening Detectives — watch-through, not uploaded"],
    ["wait","Custom thumbnail — after phone verification"]]},
  {icon:"🎧", title:"Read-Alongs (Brightwood)", big:"Book 1 complete — 5 to go", pct:17, items:[
    ["done","Book 1 read-along published on DimmiVU Kids"],
    ["wait","Book 2 Adventure Fair — watch-through, then upload"],
    ["wait","Book 3 Listening Detectives — watch-through, then upload"],
    ["wait","Books 4–6 — build, check, upload"],
    ["date","Then move to next series"]]},
  {icon:"🎬", title:"Book 1 Cartoon", big:"Paused — full narration only, no random lines", pct:65, items:[
    ["done","All 13 Flow clips assembled (61 sec)"],
    ["pause","Selected-lines cut rejected — paused to think"],
    ["wait","Cheaper animation tool decision (MagicLight / Atlabs / Steve too costly or slideshow)"]]},
  {icon:"🎙️", title:"Narration (ElevenLabs)", big:"One series left", pct:90, items:[
    ["done","Brightwood, Little Hearts, Learning Tools, Little Steps, Curious — recorded"],
    ["wait","My Voice, My World — narration remaining"],
    ["date","Cancel ElevenLabs by Jan 11 — renews Jan 13 at $22"]]},
  {icon:"📖", title:"Storybook Reader", big:"Live — checks pending", pct:80, items:[
    ["done","37 books, narration + speed control live"],
    ["wait","Your checks: Read-to-me pill, Curious corners, Book 1 speed"],
    ["wait","Launch waits for Bright Minds + Little Hearts in print"]]},
  {icon:"🧭", title:"Dashboard & Tools", big:"Login session Saturday", pct:70, items:[
    ["date","Sat Dec 26 — one Google login + sync + cleanup"],
    ["date","Wed Dec 30 — Elfsight Dimmi usage check (no test messages)"],
    ["wait","POS receipt QR/logo spot-check"],
    ["wait","2nd Bluetooth scanner — app setup untested"]]}
 ],
 dates: [
  {when:"Sat Dec 26", what:"🔐 Dashboard login session"},
  {when:"Wed Dec 30", what:"💬 Elfsight usage check"},
  {when:"Wed Jan 6", what:"🚀 Brightwood launch"},
  {when:"Mon Jan 11", what:"🎙️ Cancel ElevenLabs"},
  {when:"Fri Apr 1", what:"🏛️ GA Annual Registration due"}
 ]
};
