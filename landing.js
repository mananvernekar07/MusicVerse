/* ===== MusicVerse landing page =====*/
(function () {
    "use strict";

    /* ---------- content (update here) ---------- */
    var CONTENT = {
        title: "MusicVerse",
        text: "Your favourite Indian indie, pop and fusion tracks, reimagined in 16D and 8D audio that moves around you.",
        text2: "Put on your headphones, pick a song and press play.",
        features: ["16D & 8D audio", "Smart search", "Playlists & queue", "Share with a link"],
        signIn: "Sign in",
        guest: "Listen as guest",
        note: "No account needed to listen. Sign in to keep your playlists, history and searches on every device."
    };

    var SIGNED_KEY = "mv.signedIn";   // set while an account is signed in, so returning users skip the landing page
    var GUEST_KEY = "mv.guest";       // set for this browser session after "Listen as guest"

    function read(store, key) { try { return window[store].getItem(key); } catch (e) { return null; } }
    function write(store, key, val) { try { window[store].setItem(key, val); } catch (e) { } }
    function drop(store, key) { try { window[store].removeItem(key); } catch (e) { } }

    /* ---------- styles (same palette as the site) ---------- */
    var css = `
html.landing-open, body.landing-open { overflow: hidden !important; overscroll-behavior: none; }
.landing {
    position: fixed; inset: 0; height: 100vh; height: 100dvh; z-index: 130;
    display: grid; place-items: center; overflow: hidden;
    padding: max(16px, env(safe-area-inset-top)) max(16px, env(safe-area-inset-right)) calc(max(16px, env(safe-area-inset-bottom)) + 3vh) max(16px, env(safe-area-inset-left));
}
.landing.leaving { pointer-events: none; }
.landing-card:focus { outline: none; }

/* the home page stays visible behind, blurred and dimmed; it clears up when the card closes */
.landing-backdrop {
    position: absolute; inset: 0;
    background: rgba(0, 0, 0, .42);
    -webkit-backdrop-filter: blur(16px) saturate(1.15); backdrop-filter: blur(16px) saturate(1.15);
    opacity: 0; transition: opacity .5s ease;
}
.landing.in .landing-backdrop { opacity: 1; }
.landing.leaving .landing-backdrop { opacity: 0; }

/* the card bounces up like the mini player and the music cards (translate / scale are separate from the fit-to-screen transform) */
.landing-card {
    position: relative; width: min(500px, 100%);
    padding: clamp(26px, 5vh, 46px) clamp(22px, 5vw, 42px);
    border-radius: 30px; text-align: center;
    background-color: rgba(8, 12, 16, .5);
    box-shadow: 0 30px 80px rgba(0, 0, 0, .55);
    transform: scale(var(--fit, 1));
    translate: 0 80px; scale: .9; opacity: 0;
    transition: translate .7s cubic-bezier(.34, 1.56, .64, 1), scale .7s cubic-bezier(.34, 1.56, .64, 1), opacity .35s ease;
}
.landing.in .landing-card { translate: 0 0; scale: 1; opacity: 1; }
@media (hover: hover) {
    .landing.in:not(.leaving) .landing-card:hover {
        translate: 0 -10px; scale: 1.015;
        box-shadow: 0 44px 100px rgba(0, 0, 0, .65);
        transition: translate .5s cubic-bezier(.34, 1.56, .64, 1), scale .5s cubic-bezier(.34, 1.56, .64, 1), box-shadow .3s ease, opacity .35s ease;
    }
}
.landing.leaving .landing-card { translate: 0 26px; scale: .96; opacity: 0; transition-duration: .35s; transition-timing-function: ease; }

.landing-logo { width: clamp(88px, 17vh, 132px); height: clamp(88px, 17vh, 132px); margin: 0 auto clamp(14px, 2.6vh, 22px); border-radius: 30px; }
.landing-logo img { display: block; width: 100%; height: 100%; border-radius: 30px; object-fit: cover; }

.landing-title { margin: 0; font-family: 'Open Sans', system-ui, Arial, sans-serif; font-size: clamp(30px, 7.5vw, 40px); font-weight: 700; line-height: 1.1; letter-spacing: -.015em; color: #fff; text-wrap: balance; }
.landing-text { margin: clamp(18px, 3.2vh, 26px) 0 0; font-size: 15.5px; line-height: 1.6; color: rgba(255, 255, 255, .9); }
.landing-text.dim { margin-top: 8px; color: rgba(255, 255, 255, .68); }

/* tags and buttons float like the cards on the home page: a soft shadow, and they lift when hovered */
.landing-features { list-style: none; margin: clamp(16px, 3vh, 24px) 0 0; padding: 0; display: flex; flex-wrap: wrap; justify-content: center; gap: 10px 8px; }
.landing-features li {
    padding: 6px 11px; border-radius: 999px; font-size: 12px; color: #fff; cursor: default;
    background: linear-gradient(135deg, #2c5673, #182f40); border: 1px solid rgba(255, 255, 255, .14);
    box-shadow: 0 5px 18px rgba(0, 0, 0, .4);
}
.landing-actions { display: flex; flex-direction: column; gap: 12px; margin-top: clamp(26px, 5vh, 38px); }
.landing-actions .pill {
    padding: 15px 22px; font-size: 15px; font-weight: 700;
    box-shadow: 0 6px 22px rgba(0, 0, 0, .45);
    transition: background .2s ease;
}
.landing-actions .pill.bounce, .landing-actions .pill.bounce-soft { animation: none; }   /* the site-wide click bounce is off for these two buttons */
.landing-actions .pill:not(.primary) { background: rgba(255, 255, 255, .14); border: 1px solid rgba(255, 255, 255, .22); }
.landing .landing-logo.glow::before {
    display: block; opacity: 0; border-radius: 30px;
    box-shadow: 0 0 40px 8px rgba(120, 180, 220, .4);
    transition: opacity .35s ease;
}
@media (hover: hover) {
    .landing .landing-logo.glow:hover::before { opacity: 1; }
}
@media (min-width: 480px) { .landing-actions { flex-direction: row; } .landing-actions .pill { flex: 1; } }
@media (max-width: 479px) {
    .landing-card { padding-top: 24px; padding-bottom: 22px; }
    .landing-logo { width: clamp(80px, 14vh, 104px); height: clamp(80px, 14vh, 104px); margin-bottom: 14px; }
    .landing-text { font-size: 15px; margin-top: 18px; }
    .landing-actions { margin-top: 22px; gap: 10px; }
    .landing-note { margin-top: 14px; }
}
@media (max-width: 479px) { .landing-features { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; } .landing-features li { text-align: center; padding: 8px 10px; } }

.landing-note { margin: clamp(16px, 3vh, 22px) 0 0; font-size: 12px; line-height: 1.5; color: rgba(255, 255, 255, .62); }

/* short screens: drop the extras first; wide-and-short (phones on their side): logo on the left, text on the right */
@media (max-height: 700px) { .landing-text.dim { display: none; } }
@media (max-height: 600px) { .landing-note { display: none; } }
@media (orientation: landscape) and (max-height: 560px) {
    .landing-card { width: min(780px, 100%); display: grid; grid-template-columns: auto 1fr; column-gap: 28px; align-items: center; text-align: left; }
    .landing-logo { grid-column: 1; grid-row: 1 / span 6; margin: 0; width: clamp(80px, 30vh, 130px); height: clamp(80px, 30vh, 130px); }
    .landing-card > :not(.landing-logo) { grid-column: 2; }
    .landing-features { justify-content: flex-start; }
    .landing-actions { margin-top: 18px; }
    .landing-note { margin-top: 12px; }
}

@media (prefers-reduced-motion: reduce) { .landing, .landing * { transition: none !important; animation: none !important; } }`;
    var style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);

    /* ---------- markup ---------- */
    function esc(s) { return String(s).replace(/[&<>"']/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]; }); }

    var el = document.createElement("section");
    el.className = "landing";
    el.id = "landing";
    el.hidden = true;
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-labelledby", "landingTitle");
    el.innerHTML =
        '<div class="landing-backdrop" aria-hidden="true"></div>' +
        '<div class="landing-card glass" id="landingCard" tabindex="-1">' +
        '<span class="logo-wrap glow landing-logo"><img src="logo.png" alt="MusicVerse logo"></span>' +
        '<h2 class="landing-title glow-text" id="landingTitle">' + esc(CONTENT.title) + '</h2>' +
        '<ul class="landing-features">' + CONTENT.features.map(function (f) { return '<li class="glow">' + esc(f) + "</li>"; }).join("") + '</ul>' +
        '<p class="landing-text">' + esc(CONTENT.text) + '</p>' +
        '<p class="landing-text dim">' + esc(CONTENT.text2) + '</p>' +
        '<div class="landing-actions">' +
        '<button class="pill primary glow" id="landingSignIn" type="button">' + esc(CONTENT.signIn) + '</button>' +
        '<button class="pill glow" id="landingGuest" type="button">' + esc(CONTENT.guest) + '</button>' +
        '</div>' +
        '<p class="landing-note">' + esc(CONTENT.note) + '</p>' +
        '</div>';
    document.body.appendChild(el);
    ["wheel", "touchmove"].forEach(function (t) { el.addEventListener(t, function (e) { e.preventDefault(); }, { passive: false }); });
    var card = document.getElementById("landingCard");

    /* ---------- fit: the whole card is always visible, on any screen shape ---------- */
    function fit() {
        if (el.hidden) return;
        card.style.setProperty("--fit", "1");   // measure at full size first
        var cs = getComputedStyle(el);
        var availW = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
        var availH = el.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
        if (availW <= 0 || availH <= 0) return;
        var s = Math.min(1, availW / card.offsetWidth, availH / card.offsetHeight);
        card.style.setProperty("--fit", String(Math.floor(s * 1000) / 1000));
    }
    window.addEventListener("resize", fit);
    window.addEventListener("orientationchange", function () { setTimeout(fit, 150); });
    if (window.ResizeObserver) new ResizeObserver(fit).observe(el);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);

    /* ---------- show / hide ---------- */
    // The rest of the page is switched off (not clickable, not reachable with Tab) while the landing page is open
    function pageParts() {
        var list = [];
        if (typeof topbar !== "undefined") list.push(topbar);
        if (typeof mainEl !== "undefined") list.push(mainEl);
        if (typeof pageHistory !== "undefined") list.push(pageHistory);
        if (typeof pagePlaylists !== "undefined") list.push(pagePlaylists);
        if (typeof mini !== "undefined") list.push(mini);
        if (typeof queueEl !== "undefined") list.push(queueEl);
        return list;
    }

    function showLanding() {
        if (!el.hidden) return;
        el.hidden = false;
        document.body.classList.add("landing-open");
        document.documentElement.classList.add("landing-open");
        pageParts().forEach(function (p) { p.inert = true; });
        fit();
        requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add("in"); }); });
        setTimeout(function () { card.focus({ preventScroll: true }); }, 80);
    }

    function hideLanding() {
        if (el.hidden || el.classList.contains("leaving")) return;
        el.classList.add("leaving");
        document.body.classList.remove("landing-open");
        document.documentElement.classList.remove("landing-open");
        pageParts().forEach(function (p) { p.inert = false; });
        if (typeof siteSeconds !== "undefined") siteSeconds = 0;   // the "Subscribe" pop-up counts from now, not from the landing page
        setTimeout(function () {
            el.hidden = true;
            el.classList.remove("leaving", "in");
            if (typeof measureSpacer === "function") measureSpacer();
            if (typeof measureMarquees === "function") measureMarquees();
        }, 500);
    }

    // No mini pop-ups (subscribe / sign-in reminders) while the landing page is open
    setInterval(function () {
        if (el.hidden) return;
        if (typeof siteSeconds !== "undefined") siteSeconds = 0;
        if (typeof listenSeconds !== "undefined") listenSeconds = 0;
    }, 1000);

    /* ---------- buttons ---------- */
    document.getElementById("landingGuest").addEventListener("click", function () {
        write("sessionStorage", GUEST_KEY, "1");
        hideLanding();
    });
    document.getElementById("landingSignIn").addEventListener("click", function () {
        if (typeof openSignIn === "function") openSignIn("in");
    });

    /* ---------- follows the account: signing in closes it, signing out brings it back ---------- */
    var wasSignedIn = false;   // true while an account is signed in during this visit
    function onUser(user) {
        if (user) {
            wasSignedIn = true;
            write("localStorage", SIGNED_KEY, "1");
            drop("sessionStorage", GUEST_KEY);   // an account is in use now, so this visit is no longer "guest"
            hideLanding();
        } else {
            var hadAccount = wasSignedIn || read("localStorage", SIGNED_KEY) === "1";
            wasSignedIn = false;
            drop("localStorage", SIGNED_KEY);
            if (hadAccount) {                    // signed out (or the saved sign-in ended): back to the landing page
                drop("sessionStorage", GUEST_KEY);
                if (typeof dismissPlayer === "function") dismissPlayer();   // stop the music behind the landing page
                showLanding();
            }
        }
    }
    function hook(api) { if (api && api.configured && typeof api.onUser === "function") api.onUser(onUser); }
    if (window.mvCloud) hook(window.mvCloud);
    else window.addEventListener("mv-cloud", function () { hook(window.mvCloud); });

    /* ---------- first screen ---------- */
    var returning = read("sessionStorage", GUEST_KEY) === "1" || read("localStorage", SIGNED_KEY) === "1";
    if (!returning) showLanding();
})();