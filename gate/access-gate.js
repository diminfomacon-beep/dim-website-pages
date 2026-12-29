/* D.I.M. Business Dashboard device-approval gate (Dec 26, 2026).
   Replaces the self-set access code: anyone with the link could set
   that code, so it kept nobody out.
   New device flow Dana asked for:
     1. Tap "Request access" -> Firebase emails a one-time approval
        link to diminfo.macon@gmail.com ONLY (hardcoded recipient;
        a stranger cannot redirect it to themselves).
     2. Dana opens that email ON THE DEVICE ASKING and taps the link
        to grant it. Ignoring the email = no access.
     3. Approved device stays signed in (Firebase LOCAL persistence)
        - no code, no lock button, nothing to tap again.
   "Grant with Google" is the same grant without waiting for email:
   only diminfo.macon@gmail.com is accepted; any other account is
   signed straight back out.
   Honest limit: pages are still public-but-unlinked static files, so
   this stops strangers using the dashboard normally; it is not
   server-side protection of the underlying files/sheets. */
(function () {
  'use strict';
  var OWNER_EMAIL = 'diminfo.macon@gmail.com';
  var SENT_KEY = 'dimDashAccessReqSentAt';
  var APPROVED_KEY = 'dimDashDeviceApprovedV1';
  // Durable approved-device marker (Dec 29 fix): Firebase LOCAL
  // persistence alone was not surviving close/reopen for Dana, so an
  // approved device also remembers itself in localStorage + a
  // long-lived cookie. Set only after the owner account signs in
  // (email link or Google); cleared if a different account appears.
  function rememberApproved() {
    try { localStorage.setItem(APPROVED_KEY, '1'); } catch (e) {}
    try { document.cookie = APPROVED_KEY + '=1; Max-Age=34560000; Path=/; SameSite=Lax' + (location.protocol === 'https:' ? '; Secure' : ''); } catch (e) {}
  }
  function forgetApproved() {
    try { localStorage.removeItem(APPROVED_KEY); } catch (e) {}
    try { document.cookie = APPROVED_KEY + '=; Max-Age=0; Path=/; SameSite=Lax'; } catch (e) {}
  }
  function hasApproved() {
    try { if (localStorage.getItem(APPROVED_KEY) === '1') return true; } catch (e) {}
    return document.cookie.split(';').some(function (c) { return c.trim() === APPROVED_KEY + '=1'; });
  }
  // Old self-set-code keys: clear so they can never unlock anything.
  ['dimDashCodeHashV1','dimDashCodeSaltV1','dimDashUnlockedV1'].forEach(function(k){
    try { localStorage.removeItem(k); } catch (e) {}
  });

  function unlock() {
    document.documentElement.classList.remove('dim-locked');
    var gate = document.getElementById('dim-access-gate');
    if (gate) gate.remove();
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src; s.onload = resolve; s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  function showGate(auth, note) {
    if (document.getElementById('dim-access-gate')) {
      if (note) document.getElementById('dim-gate-msg').textContent = note;
      return;
    }
    var wrap = document.createElement('div');
    wrap.id = 'dim-access-gate';
    wrap.style.cssText = 'position:fixed;inset:0;z-index:99999;background:linear-gradient(160deg,#07122e,#063b4d 65%,#7c2d12);' +
      'display:flex;align-items:center;justify-content:center;padding:20px;font-family:system-ui,Arial;color:#fff;visibility:visible;overflow:auto';
    wrap.innerHTML =
      '<div style="background:#101c42;border:2px solid #14b8a6;border-radius:24px;padding:28px 24px;max-width:400px;width:100%;text-align:center;box-shadow:0 12px 40px rgba(0,0,0,.5)">' +
      '<div style="font-size:52px;line-height:1">🔐</div>' +
      '<h1 style="margin:12px 0 4px;font-size:26px;background:linear-gradient(90deg,#ffe259,#ff7b00);-webkit-background-clip:text;background-clip:text;color:transparent">Business Dashboard</h1>' +
      '<p style="margin:8px 0 6px;color:#e2e8f0;font-size:17px;line-height:1.45">This device is not approved yet.</p>' +
      '<p style="margin:0 0 18px;color:#c7d2e8;font-size:15px;line-height:1.5">Tap <b>Request access</b> and an approval email goes to<br><b>' + OWNER_EMAIL + '</b>.<br>' +
      'Open that email <b>on this device</b> and tap the link to grant access. Once granted, this device stays approved.</p>' +
      '<button id="dim-gate-request" type="button" style="width:100%;min-height:62px;border:0;border-radius:16px;background:#ff7b00;color:#fff;font:800 20px system-ui,Arial;cursor:pointer">📧 Request access</button>' +
      '<button id="dim-gate-google" type="button" style="width:100%;min-height:56px;margin-top:12px;border:2px solid #14b8a6;border-radius:16px;background:#fff;color:#111;font:800 17px system-ui,Arial;cursor:pointer">Grant with Google instead</button>' +
      '<p id="dim-gate-msg" style="min-height:44px;margin:14px 0 0;color:#fde68a;font-weight:700;font-size:15px;line-height:1.45">' + (note || '') + '</p>' +
      '</div>';
    document.body.appendChild(wrap);
    var msg = document.getElementById('dim-gate-msg');
    var reqBtn = document.getElementById('dim-gate-request');
    var gBtn = document.getElementById('dim-gate-google');

    reqBtn.onclick = function () {
      var last = 0;
      try { last = +localStorage.getItem(SENT_KEY) || 0; } catch (e) {}
      if (Date.now() - last < 60000) {
        msg.textContent = 'Request already sent — check the diminfo inbox (and spam) on this device.';
        return;
      }
      reqBtn.disabled = true; reqBtn.style.opacity = '.6';
      msg.textContent = 'Sending request…';
      auth.sendSignInLinkToEmail(OWNER_EMAIL, {
        url: location.origin + location.pathname,
        handleCodeInApp: true
      }).then(function () {
        try { localStorage.setItem(SENT_KEY, String(Date.now())); } catch (e) {}
        msg.textContent = '✅ Request sent to ' + OWNER_EMAIL + '. Open that email on THIS device and tap the link to grant access.';
      }).catch(function (e) {
        msg.textContent = 'Could not send just now (' + (e && e.code ? e.code : 'error') + '). Try Grant with Google, or try again in a minute.';
      }).finally(function () {
        reqBtn.disabled = false; reqBtn.style.opacity = '1';
      });
    };

    gBtn.onclick = function () {
      msg.textContent = 'Opening Google sign-in…';
      var provider = new firebase.auth.GoogleAuthProvider();
      provider.setCustomParameters({ login_hint: OWNER_EMAIL });
      // Redirect (not popup) so the grant lands in this same browser
      // view that Dana reopens later; popups on phones can sign in
      // inside a throwaway view whose storage is then discarded.
      auth.signInWithRedirect(provider).catch(function (e) {
        msg.textContent = 'Google sign-in did not finish (' + (e && e.code ? e.code : 'error') + ').';
      });
    };
  }

  function start() {
    // Show the gate immediately so content never flashes; auth check
    // below removes it for an already-approved device.
    var pendingNote = 'Checking this device…';
    if (hasApproved()) unlock(); else showGate(null, pendingNote);
    var reqBtn = document.getElementById('dim-gate-request');
    var gBtn = document.getElementById('dim-gate-google');
    if (reqBtn) reqBtn.disabled = true;
    if (gBtn) gBtn.disabled = true;

    Promise.resolve()
      .then(function () {
        if (typeof firebase !== 'undefined' && firebase.auth) return null;
        return loadScript('https://www.gstatic.com/firebasejs/10.8.0/firebase-app-compat.js')
          .then(function () { return loadScript('https://www.gstatic.com/firebasejs/10.8.0/firebase-auth-compat.js'); });
      })
      .then(function () {
        if (!firebase.apps.length) {
          firebase.initializeApp({
            apiKey: "AIzaSyAFh17kO3JE1CyuH9XrqWu19RvadSEFP20",
            authDomain: "gift-planning-form.firebaseapp.com",
            projectId: "gift-planning-form",
            storageBucket: "gift-planning-form.firebasestorage.app",
            messagingSenderId: "777169863477",
            appId: "1:777169863477:web:2fd112b16b0982dc7c427c"
          });
        }
        var auth = firebase.auth();
        return auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(function () {})
          .then(function () { return auth; });
      })
      .then(function (auth) {
        // Arriving from the approval email link?
        var finishing = Promise.resolve();
        if (auth.isSignInWithEmailLink(location.href)) {
          var msgEl = document.getElementById('dim-gate-msg');
          if (msgEl) msgEl.textContent = 'Granting this device…';
          finishing = auth.signInWithEmailLink(OWNER_EMAIL, location.href)
            .then(function () {
              try { localStorage.removeItem(SENT_KEY); } catch (e) {}
              history.replaceState(null, '', location.origin + location.pathname);
            })
            .catch(function (e) {
              history.replaceState(null, '', location.origin + location.pathname);
              showGate(auth, 'That approval link was expired or already used. Tap Request access for a fresh one.');
            });
        }
        return finishing
          .then(function () { return auth.getRedirectResult ? auth.getRedirectResult().catch(function () {}) : null; })
          .then(function () { return auth.authStateReady ? auth.authStateReady().catch(function () {}) : null; })
          .then(function () {
          auth.onAuthStateChanged(function (user) {
            if (user && (user.email || '').toLowerCase() === OWNER_EMAIL) {
              rememberApproved();
              unlock();
            } else if (user) {
              forgetApproved();
              document.documentElement.classList.add('dim-locked');
              auth.signOut();
              showGate(auth, 'That account is not approved for the dashboard. The request email goes to ' + OWNER_EMAIL + ' only.');
              enableButtons();
            } else if (hasApproved()) {
              unlock();
            } else {
              showGate(auth);
              enableButtons();
            }
          });
        });
        function enableButtons() {
          var r = document.getElementById('dim-gate-request');
          var g = document.getElementById('dim-gate-google');
          if (r) r.disabled = false;
          if (g) g.disabled = false;
          var m = document.getElementById('dim-gate-msg');
          if (m && m.textContent === pendingNote) m.textContent = '';
          // Rebind handlers with the live auth object.
          var gate = document.getElementById('dim-access-gate');
          if (gate && !gate.dataset.bound) {
            gate.dataset.bound = '1';
            var note = m ? m.textContent : '';
            gate.remove();
            showGate(auth, note);
          }
        }
      })
      .catch(function () {
        var m = document.getElementById('dim-gate-msg');
        if (m) m.textContent = 'Approval check needs an internet connection. Reconnect and refresh.';
      });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
