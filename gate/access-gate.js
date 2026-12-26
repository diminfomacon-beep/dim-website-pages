/* D.I.M. Business Dashboard access-code gate.
   Dana chose a code instead of a Google login (Dec 26, 2026).
   First visit on a device: Dana sets the code. After that the device
   remembers her until she taps Lock. Protects dashboard/status/
   calendar/bundle only — never the customer store.
   Note: this is a screen lock, not server security. The pages are
   still public-but-unlinked files; the code keeps casual eyes out. */
(function () {
  'use strict';
  var HASH_KEY = 'dimDashCodeHashV1';
  var SALT_KEY = 'dimDashCodeSaltV1';
  var OPEN_KEY = 'dimDashUnlockedV1';

  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function lsDel(k) { try { localStorage.removeItem(k); } catch (e) {} }

  function fallbackHash(str) {
    var h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (var i = 0; i < str.length; i++) {
      var ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return 'f' + (h2 >>> 0).toString(16) + (h1 >>> 0).toString(16);
  }

  function hashCode(code, salt) {
    var text = salt + '::' + code;
    if (window.crypto && crypto.subtle && window.TextEncoder) {
      return crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)).then(function (buf) {
        return Array.prototype.map.call(new Uint8Array(buf), function (b) {
          return ('0' + b.toString(16)).slice(-2);
        }).join('');
      }).catch(function () { return fallbackHash(text); });
    }
    return Promise.resolve(fallbackHash(text));
  }

  function newSalt() {
    var a = new Uint8Array(12);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(a);
    else for (var i = 0; i < a.length; i++) a[i] = Math.floor(Math.random() * 256);
    return Array.prototype.map.call(a, function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
  }

  function unlock() {
    document.documentElement.classList.remove('dim-locked');
    var gate = document.getElementById('dim-access-gate');
    if (gate) gate.remove();
    addLockButton();
  }

  function remember(hash) { lsSet(OPEN_KEY, hash.slice(0, 24)); }

  function addLockButton() {
    if (document.getElementById('dim-lock-btn')) return;
    var btn = document.createElement('button');
    btn.id = 'dim-lock-btn';
    btn.type = 'button';
    btn.textContent = '🔒 Lock';
    btn.setAttribute('aria-label', 'Lock the Business Dashboard on this device');
    btn.style.cssText = 'position:fixed;left:14px;bottom:14px;z-index:99998;background:#0e7490;color:#fff;' +
      'border:2px solid #2dd4bf;border-radius:999px;padding:10px 18px;font:800 15px system-ui,Arial;' +
      'cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.45)';
    btn.onclick = function () {
      lsDel(OPEN_KEY);
      location.reload();
    };
    document.body.appendChild(btn);
  }

  function showGate(mode) {
    var wrap = document.createElement('div');
    wrap.id = 'dim-access-gate';
    wrap.style.cssText = 'position:fixed;inset:0;z-index:99999;background:linear-gradient(160deg,#07122e,#063b4d 65%,#7c2d12);' +
      'display:flex;align-items:center;justify-content:center;padding:20px;font-family:system-ui,Arial;color:#fff;visibility:visible';
    var setup = mode === 'setup';
    wrap.innerHTML =
      '<div style="background:#101c42;border:2px solid #14b8a6;border-radius:24px;padding:28px 24px;max-width:380px;width:100%;text-align:center;box-shadow:0 12px 40px rgba(0,0,0,.5)">' +
      '<div style="font-size:52px;line-height:1">🔒</div>' +
      '<h1 style="margin:12px 0 4px;font-size:26px;background:linear-gradient(90deg,#ffe259,#ff7b00);-webkit-background-clip:text;background-clip:text;color:transparent">Business Dashboard</h1>' +
      '<p style="margin:6px 0 18px;color:#c7d2e8;font-size:16px">' +
        (setup ? 'First time on this device.<br>Create your access code.' : 'Enter your access code.') + '</p>' +
      '<input id="dim-code-1" type="password" inputmode="numeric" autocomplete="' + (setup ? 'new-password' : 'current-password') + '" ' +
        'placeholder="' + (setup ? 'New code (4+ numbers)' : 'Access code') + '" ' +
        'style="width:100%;box-sizing:border-box;font-size:22px;text-align:center;letter-spacing:4px;padding:16px;border-radius:14px;border:2px solid #2b4a7d;background:#fff;color:#111;-webkit-text-fill-color:#111">' +
      (setup
        ? '<input id="dim-code-2" type="password" inputmode="numeric" autocomplete="new-password" placeholder="Type it again" ' +
          'style="width:100%;box-sizing:border-box;font-size:22px;text-align:center;letter-spacing:4px;padding:16px;border-radius:14px;border:2px solid #2b4a7d;background:#fff;color:#111;-webkit-text-fill-color:#111;margin-top:12px">'
        : '') +
      '<p id="dim-code-err" style="min-height:22px;margin:10px 0 0;color:#fda4af;font-weight:700;font-size:15px"></p>' +
      '<button id="dim-code-go" type="button" style="width:100%;min-height:60px;margin-top:8px;border:0;border-radius:16px;background:#ff7b00;color:#fff;font:800 20px system-ui,Arial;cursor:pointer">' +
        (setup ? 'Set code & open' : 'Open dashboard') + '</button>' +
      (setup ? '<p style="margin:14px 0 0;color:#94a3b8;font-size:14px">Use the same code on your other phone.</p>' : '') +
      '</div>';
    document.body.appendChild(wrap);

    var input1 = document.getElementById('dim-code-1');
    var input2 = document.getElementById('dim-code-2');
    var err = document.getElementById('dim-code-err');
    var go = document.getElementById('dim-code-go');
    var tries = 0;
    setTimeout(function () { input1.focus(); }, 60);

    function fail(msg) {
      err.textContent = msg;
      input1.value = '';
      if (input2) input2.value = '';
      input1.focus();
    }

    function submit() {
      var code = input1.value.trim();
      if (setup) {
        if (code.length < 4) { fail('Code needs at least 4 numbers.'); return; }
        if (code !== input2.value.trim()) { fail('Codes do not match. Try again.'); return; }
        var salt = newSalt();
        hashCode(code, salt).then(function (hash) {
          lsSet(SALT_KEY, salt);
          lsSet(HASH_KEY, hash);
          remember(hash);
          unlock();
        });
      } else {
        if (!code) { fail('Type your code first.'); return; }
        hashCode(code, lsGet(SALT_KEY) || '').then(function (hash) {
          if (hash === lsGet(HASH_KEY)) {
            remember(hash);
            unlock();
          } else {
            tries++;
            fail(tries >= 3 ? 'Not the code. Slow down and try again.' : 'Not the code. Try again.');
            if (tries >= 3) {
              go.disabled = true;
              go.style.opacity = '.55';
              setTimeout(function () { go.disabled = false; go.style.opacity = '1'; tries = 0; }, 5000);
            }
          }
        });
      }
    }

    go.onclick = submit;
    [input1, input2].forEach(function (el) {
      if (el) el.addEventListener('keydown', function (e) { if (e.key === 'Enter') submit(); });
    });
  }

  function start() {
    var hash = lsGet(HASH_KEY);
    if (!hash) { showGate('setup'); return; }
    if (lsGet(OPEN_KEY) === hash.slice(0, 24)) { unlock(); return; }
    showGate('enter');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
