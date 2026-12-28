/* ===== SINGLE SOURCE OF TRUTH for dashboard summary cards + Status Board =====
   Daily update: edit ONLY this file. Dashboard home (summary row) and /status/
   both render from STATUS below. When a project is completely finished,
   delete its summary card (see removeWhen) and its status card, add the next
   project, update the date, push this one file. ===== */
/* ===== UPDATE HERE: edit this one list, the page rebuilds itself ===== */
const STATUS = {
 updated: "Updated Mon Dec 28, 2026",
 wins: [
  {big:"8 series", label:"📖 All shelves live in Story Nook"},
  {big:"5 of 6", label:"📚 Brightwood books approved"},
  {big:"14 covers", label:"✅ Adult shelf live in Story Nook"}
 ],
 summary: [
  {icon:"📚", title:"Brightwood Print", big:"5 of 6", line:"approved • Book 4 processing • Jan 6 launch", pct:83, removeWhen:"Remove when 6/6 approved AND Jan 6 launch done"},
  {icon:"▶️", title:"DimmiVU Kids", big:"LIVE", line:"channel launched • Book 1 published", pct:80, removeWhen:"Remove when all series launched on channel"},
  {icon:"🎧", title:"Read-Alongs", big:"1 of 6", line:"Book 1 complete • 5 to go in Brightwood", pct:17, removeWhen:"When Brightwood done, move card to next series"},
  {icon:"🎬", title:"Book 1 Cartoon", big:"PAUSED", line:"13 clips done • full narration only", pct:65, removeWhen:"Remove when full-narration cartoon posted"},
  {icon:"📅", title:"Overall Books Plan", big:"JAN", line:"Brightwood Jan 6 • Feb Story Nook launch", pct:20, removeWhen:"Remove when Feb launch done, add next month"},
  {icon:"📖", title:"DimmiVU Story Nook", big:"LIVE", line:"8 series • adult shelf 14 covers", pct:90, removeWhen:"Remove when reader launched"}
 ],
 cards: [
  {icon:"📚", title:"Brightwood Print Books", big:"5 approved — Book 4 still processing", pct:83, items:[
    ["done","Books 1, 2, 3, 5, 6 approved print-only"],
    ["wait","Book 4 The Puzzle Bridge — In Processing"],
    ["date","Launch Jan 6, 2027 — order full set when all 6 ready"],
    ["wait","Fix Book 1–2 dates + Book 2–6 titles when metadata unlocks"],
    ["done","W-9/bank resolved — PayPal payout is fine, nothing to file"]]},
  {icon:"▶️", title:"DimmiVU Kids (YouTube)", big:"Channel live — Book 1 published", pct:50, items:[
    ["done","Book 1 read-along live, made-for-kids"],
    ["wait","Book 2 Adventure Fair — watch/fix backgrounds, not uploaded yet"],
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
  {icon:"👐", title:"Narration + Adult Shelf", big:"Adult shelf live — 14 covers, all narrated", pct:95, items:[
    ["done","Little Hands all 10 live with narration — shelves even at 8 series"],
    ["done","Women, Becoming 5 + Motherhood 6 — narrated, live $4.99/subscription"],
    ["done","52 Weeks of Leadership Wisdom + The Power of Your Voice — narrated, live"],
    ["wait","Leadership/voice pages: your Canva alignment, then pages swap (preview-only for now)"],
    ["wait","Spot-checks: adult shelf, Little Hands Book 1 narration, Next Book"],
    ["date","Jan 11: ElevenLabs decision — renews Jan 13 at $22; may keep 1 month for Laura's 4 Pippa books"]]},
  {icon:"📖", title:"DimmiVU Story Nook", big:"Live — 8 series + adult shelf 14 covers", pct:90, items:[
    ["done","Adult shelf Dec 27 night: Women, Becoming + Motherhood + leadership/voice, featured row 14 covers"],
    ["done","Little Hands live Dec 27 — 4 series ages 2–4 + 4 series ages 4–8, done with series for now"],
    ["done","Next Book sticky button + compact symbol controls (you like the setup)"],
    ["done","Dec 28: My Voice, My World all 6 page-2 titles fixed + verified; other series clean"],
    ["wait","Kids Play activities: only Little Hands, Brightwood + Little Learning Tools pop up — leave as-is; you'll make real activities in Canva, then send to upload"],
    ["wait","Spot-check My Voice Book 6 page 2 title (fresh refresh if cached)"],
    ["done","Print pre-order form: multi-book, tax, full-series bundle discount — you tested, email received"],
    ["done","Order print for anyone, pause below book, 'The End' pages for Discoverers + Hands"],
    ["done","Adult Play Nook live, coloring phone-friendly; email sign-in + icon (iPhone great)"],
    ["wait","Spot-checks: Next Book, Adult Play final, Android icon, email login, forgot-code"],
    ["wait","Short kids-text cleanup still to re-add"],
    ["wait","Launch waits for Bright Minds + Little Hearts in print"]]},
  {icon:"🧭", title:"Dashboard & Tools", big:"Email device approval live", pct:80, items:[
    ["done","Dec 26: email approval replaced access code — iPhone works"],
    ["wait","Android dashboard access + status widget setup — untried"],
    ["wait","Payroll: re-enter name in Settings"],
    ["date","Wed Dec 30 — Elfsight Dimmi usage check (no test messages)"],
    ["done","Dec 28: all MacBid items picked up"],
    ["wait","POS receipt spot-check; 2nd Bluetooth scanner untested"]]}
 ],
 dates: [
  {when:"Wed Dec 30", what:"💬 Elfsight usage check"},
  {when:"Fri Jan 1", what:"🎉 New Year greeting 9 AM • shop closed"},
  {when:"Wed Jan 6", what:"🚀 Brightwood launch"},
  {when:"Mon Jan 11", what:"🎙️ ElevenLabs decision (Pippa?)"},
  {when:"Thu Apr 1", what:"🏛️ GA Annual Registration due"}
 ]
,
 calendar:[
  {date:"2026-12-30",icon:"💬",what:"Elfsight Dimmi usage check",who:"Muse",note:"Dashboard only, no test messages"},
  {date:"2027-01-01",icon:"🎉",what:"New Year greeting 9 AM • shop closed",who:"Muse"},
  {date:"2027-01-06",icon:"🚀",what:"Brightwood print launch",who:"Both"},
  {date:"2027-01-11",icon:"🎙️",what:"ElevenLabs decision",who:"Dana",note:"Renews Jan 13 at $22; may keep 1 month for Laura's 4 Pippa books"},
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
  {when:"Daily ~7 AM + ~3 PM",icon:"📊",what:"Status Board + summary cards update",who:"Muse"},
  {when:"Daily ~9:53 AM",icon:"🎬",what:"Google Flow credits reminder",who:"Muse"},
  {when:"Mondays ~8:13 AM",icon:"📱",what:"Weekly social post draft for approval",who:"Both"},
  {when:"Every 2 weeks",icon:"🏷️",what:"Supplier closeout check",who:"Muse"}
 ]
};
