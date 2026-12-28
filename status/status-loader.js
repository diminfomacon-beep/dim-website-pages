/* Fresh status from Firebase (doc dashboardStatus/current, field "payload" =
   JSON string). Pages render the bundled status-data.js fallback first, then
   this re-renders with the Firebase copy when it arrives. Any failure =
   fallback stays. Daily updates write ONLY the Firebase doc (no GitHub push,
   no approval tap). See workspace/business-dashboard-dec22/status-firebase/. */
(function () {
  var URL = "https://firestore.googleapis.com/v1/projects/gift-planning-form/databases/(default)/documents/dashboardStatus/current";
  function valid(s) {
    return s && typeof s.updated === "string" && Array.isArray(s.summary) &&
      Array.isArray(s.cards) && Array.isArray(s.wins) && Array.isArray(s.dates);
  }
  fetch(URL, { cache: "no-store" })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (doc) {
      var payload = doc && doc.fields && doc.fields.payload && doc.fields.payload.stringValue;
      if (!payload) return;
      var fresh = JSON.parse(payload);
      if (!valid(fresh)) return;
      window.STATUS = fresh;
      if (typeof window.__statusRender === "function") window.__statusRender(fresh);
    })
    .catch(function () { /* fallback already on screen */ });
})();
