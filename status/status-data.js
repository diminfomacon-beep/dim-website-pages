/* ===== SINGLE SOURCE OF TRUTH for dashboard summary cards + Status Board =====
   Daily update: edit ONLY this file. Dashboard home (summary row) and /status/
   both render from STATUS below. When a project is completely finished,
   delete its summary card (see removeWhen) and its status card, add the next
   project, update the date, push this one file. ===== */
/* ===== UPDATE HERE: edit this one list, the page rebuilds itself ===== */
const STATUS = {
 updated: "Updated Sat Dec 26, 2026",
 wins: [
  {big:"5 of 6", label:"📚 Brightwood books approved"},
  {big:"▶️ LIVE", label:"DimmiVU Kids Book 1"},
  {big:"✍️ 3", label:"Write Your Own stories live"}
 ],
 summary: [
  {icon:"📚", title:"Brightwood Print", big:"5 of 6", line:"approved • Book 4 processing • Jan 6 launch", pct:83, removeWhen:"Remove when 6/6 approved AND Jan 6 launch done"},
  {icon:"▶️", title:"DimmiVU Kids", big:"LIVE", line:"channel launched • Book 1 published", pct:80, removeWhen:"Remove when all series launched on channel"},
  {icon:"🎧", title:"Read-Alongs", big:"1 of 6", line:"Book 1 complete • 5 to go in Brightwood", pct:17, removeWhen:"When Brightwood done, move card to next series"},
  {icon:"🎬", title:"Book 1 Cartoon", big:"PAUSED", line:"13 clips done • full narration only", pct:65, removeWhen:"Remove when full-narration cartoon posted"},
  {icon:"🎙️", title:"Narration", big:"1 series left", line:"My Voice, My World • cancel ElevenLabs Jan 11", pct:90, removeWhen:"Remove when My Voice, My World recorded"},
  {icon:"📖", title:"DimmiVU Story Nook", big:"LIVE", line:"redesign live • iPhone voice fix today", pct:80, removeWhen:"Remove when reader launched"}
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
    ["wait","Full narration ~1,440 Flow credits/book — nothing bought"]]},
  {icon:"🎙️", title:"Narration (ElevenLabs)", big:"One series left", pct:90, items:[
    ["done","Brightwood, Little Hearts, Learning Tools, Little Steps, Curious — recorded"],
    ["wait","My Voice, My World — narration remaining"],
    ["date","Cancel ElevenLabs by Jan 11 — renews Jan 13 at $22"]]},
  {icon:"📖", title:"DimmiVU Story Nook", big:"Live — redesign + Write Your Own", pct:80, items:[
    ["done","Your checks good: Read-to-me pill, Curious corners, locked popup, Book 1 speed"],
    ["done","Renamed Story Nook — banner, cards, Play Nook live"],
    ["done","Write Your Own: 3 stories live, free for now"],
    ["done","8 animated reading buddies live"],
    ["wait","iPhone Read to me (Write Your Own) silent — fix today Dec 26"],
    ["wait","Forgot-code email reset — your spot-check"],
    ["wait","Re-add: Next Book, print order for anyone, pause/play below book"],
    ["wait","Launch waits for Bright Minds + Little Hearts in print"]]},
  {icon:"🧭", title:"Dashboard & Tools", big:"Login session today", pct:70, items:[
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
  {when:"Thu Apr 1", what:"🏛️ GA Annual Registration due"}
 ]
,
 calendar:[
  {date:"2026-12-26",icon:"🔐",what:"Dashboard login + sync session",who:"Both",note:"Confirm — resting this weekend"},
  {date:"2026-12-30",icon:"💬",what:"Elfsight Dimmi usage check",who:"Muse",note:"Dashboard only, no test messages"},
  {date:"2027-01-01",icon:"🎉",what:"New Year greeting 9 AM • shop closed",who:"Muse"},
  {date:"2027-01-06",icon:"🚀",what:"Brightwood print launch",who:"Both"},
  {date:"2027-01-11",icon:"🎙️",what:"Cancel ElevenLabs",who:"Dana",note:"Renews Jan 13 at $22 if not cancelled"},
  {date:"2027-01-15",icon:"📚",what:"Ingram: submit Little Hearts, Big Feelings",who:"Both"},
  {date:"2027-02-01",icon:"📚",what:"Ingram: submit Little Steps Big Skills",who:"Both"},
  {date:"2027-02-15",icon:"🚀",what:"Little Hearts launch (mid-Feb)",who:"Both"},
  {date:"2027-03-01",icon:"📚",what:"Ingram: submit Curious Little Minds",who:"Both"},
  {date:"2027-03-15",icon:"🚀",what:"Little Steps launch (mid-Mar)",who:"Both"},
  {date:"2027-04-01",icon:"🏛️",what:"GA Annual Registration due + submit Little Learning Tools",who:"Both"},
  {date:"2027-04-15",icon:"🚀",what:"Curious Little Minds launch (mid-Apr)",who:"Both"},
  {date:"2027-05-15",icon:"📚",what:"Ingram: submit My Voice, My World + Learning Tools launch (mid-May)",who:"Both"},
  {date:"2027-06-01",icon:"🚀",what:"My Voice, My World launch (June)",who:"Both"}
 ],
 recurring:[
  {when:"Daily 6:00 AM",icon:"🌐",what:"Store live-page check",who:"Muse",note:"Silent unless something's wrong"},
  {when:"Daily ~7:00 AM",icon:"📊",what:"Status Board + summary cards update",who:"Muse"},
  {when:"Daily ~9:53 AM",icon:"🎬",what:"Google Flow credits reminder",who:"Muse"},
  {when:"Mondays ~8:13 AM",icon:"📱",what:"Weekly social post draft for approval",who:"Both"},
  {when:"Every 2 weeks",icon:"🏷️",what:"Supplier closeout check",who:"Muse"}
 ]
};
