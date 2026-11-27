/* ===== MusicVerse landing page =====*/
(function () {
    "use strict";
    /* ---------- content (update here) ---------- */
    var CONTENT = {
        title: "MusicVerse",
        text: "Immersive 16D and 8D audio and remixes in one place, with smart search, genre filters, playlists and a queue.",
        text2: "Put on your headphones, pick a song and press play.",
        features: ["16D & 8D audio", "Smart search", "Genre filters", "Playlists", "Queue & autoplay"],
        signIn: "Sign in",
        guest: "Listen as guest",
        create: "New here? Create an account",
        note: "No account needed to listen. Sign in to keep your playlists, history and searches on every device."
    };

    var SIGNED_KEY = "mv.signedIn";   // set while an account is signed in, so returning users skip the landing page
    var GUEST_KEY = "mv.guest";       // set for this browser session after "Listen as guest"

    function read(store, key) { try { return window[store].getItem(key); } catch (e) { return null; } }
    function write(store, key, val) { try { window[store].setItem(key, val); } catch (e) {} }
    function drop(store, key) { try { window[store].removeItem(key); } catch (e) {} }

    /* ---------- styles (same palette as the site) ---------- */
    var css = [
        "body.landing-open { overflow: hidden; }",
        ".landing { position: fixed; inset: 0; z-index: 130; display: grid; place-items: center; overflow-y: auto;",
        "  padding: max(20px, env(safe-area-inset-top)) max(20px, env(safe-area-inset-right)) max(20px, env(safe-area-inset-bottom)) max(20px, env(safe-area-inset-left));",
        "  background: radial-gradient(60% 50% at 18% 8%, rgba(72, 128, 168, .38), transparent 62%),",
        "              radial-gradient(55% 50% at 88% 92%, rgba(48, 86, 113, .34), transparent 62%),",
        "              linear-gradient(160deg, #305671 0%, #2e3e48 40%, #1d1f21 75%, #000 100%);",
        "  opacity: 0; transform: scale(1.02); transition: opacity .45s ease, transform .45s ease; }",
        ".landing.in { opacity: 1; transform: none; }",
        ".landing.leaving { opacity: 0; transform: translateY(-16px) scale(.99); pointer-events: none; }",
        ".landing-orb { position: fixed; border-radius: 50%; filter: blur(70px); opacity: .45; pointer-events: none; animation: landingDrift 16s ease-in-out infinite alternate; }",
        ".landing-orb.a { width: 340px; height: 340px; left: -90px; top: 10%; background: #3d7ba3; }",
        ".landing-orb.b { width: 300px; height: 300px; right: -70px; bottom: 6%; background: #305671; animation-delay: -6s; }",
        "@keyframes landingDrift { to { transform: translate(40px, -30px) scale(1.12); } }",
        ".landing-card { position: relative; width: min(540px, 100%); padding: clamp(26px, 5vw, 44px) clamp(20px, 5vw, 40px); border-radius: 30px; text-align: center; margin: auto; }",
        ".landing-logo { width: 104px; height: 104px; margin: 0 auto 18px; border-radius: 26px; }",
        ".landing-logo img { display: block; width: 100%; height: 100%; border-radius: 26px; object-fit: cover; }",
        ".landing-logo.glow::before { opacity: 1; border-radius: 26px; box-shadow: 0 0 36px 6px rgba(120, 180, 220, .32); }",
        ".landing-kicker { margin: 0 0 2px; font-family: 'Open Sans', system-ui, Arial, sans-serif; font-size: 18px; font-weight: 400; color: rgba(255, 255, 255, .85); }",
        ".landing-title { margin: 0; font-family: 'Open Sans', system-ui, Arial, sans-serif; font-size: clamp(40px, 10vw, 58px); font-weight: 700; line-height: 1.05; letter-spacing: -.01em; color: #fff; }",
        ".landing-text { margin: 16px 0 0; font-size: 15px; line-height: 1.55; color: rgba(255, 255, 255, .9); }",
        ".landing-text.dim { margin-top: 6px; color: rgba(255, 255, 255, .68); }",
        ".landing-features { list-style: none; margin: 18px 0 0; padding: 0; display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; }",
        ".landing-features li { padding: 7px 13px; border-radius: 999px; background: var(--chip, rgba(255, 255, 255, .1)); font-size: 12.5px; color: rgba(255, 255, 255, .92); }",
        ".landing-bars { display: flex; align-items: flex-end; justify-content: center; gap: 4px; height: 22px; margin-top: 22px; opacity: .55; }",
        ".landing-bars b { width: 4px; height: 6px; border-radius: 2px; background: #fff; animation: landingBar 1s ease-in-out infinite; }",
        ".landing-bars b:nth-child(2n) { animation-delay: .2s; } .landing-bars b:nth-child(3n) { animation-delay: .45s; } .landing-bars b:nth-child(5n) { animation-delay: .7s; }",
        "@keyframes landingBar { 0%, 100% { height: 5px; } 50% { height: 20px; } }",
        ".landing-actions { display: flex; flex-direction: column; gap: 10px; margin-top: 22px; }",
        ".landing-actions .pill { padding: 14px 22px; font-size: 15px; font-weight: 700; }",
        "@media (min-width: 480px) { .landing-actions { flex-direction: row; } .landing-actions .pill { flex: 1; } }",
        ".landing-create { margin-top: 14px; }",
        ".landing-note { margin: 14px 0 0; font-size: 12px; line-height: 1.5; color: rgba(255, 255, 255, .62); }",
        "@media (prefers-reduced-motion: reduce) { .landing, .landing * { transition: none !important; animation: none !important; } }"
    ].join("\n");
    var style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);

    /* ---------- markup ---------- */
    function esc(s) { return String(s).replace(/[&<>"']/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]; }); }

    var el = document.createElement("section");
    el.className = "landing";
    el.id = "landing";
    el.hidden = true;
    el.setAttribute("role", "region");
    el.setAttribute("aria-labelledby", "landingTitle");
    var bars = "";
    for (var i = 0; i < 11; i++) bars += "<b></b>";
    el.innerHTML =
        '<div class="landing-orb a" aria-hidden="true"></div><div class="landing-orb b" aria-hidden="true"></div>' +
        '<div class="landing-card glass">' +
            '<span class="logo-wrap glow landing-logo"><img src="logo.png" alt="MusicVerse logo"></span>' +
            '<p class="landing-kicker">' + esc(CONTENT.kicker) + '</p>' +
            '<h2 class="landing-title" id="landingTitle">' + esc(CONTENT.title) + '</h2>' +
            '<p class="landing-text">' + esc(CONTENT.text) + '</p>' +
            '<p class="landing-text dim">' + esc(CONTENT.text2) + '</p>' +
            '<ul class="landing-features">' + CONTENT.features.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + '</ul>' +
            '<div class="landing-bars" aria-hidden="true">' + bars + '</div>' +
            '<div class="landing-actions">' +
                '<button class="pill primary glow" id="landingSignIn" type="button">' + esc(CONTENT.signIn) + '</button>' +
                '<button class="pill glow" id="landingGuest" type="button">' + esc(CONTENT.guest) + '</button>' +
            '</div>' +
            '<button class="link-btn landing-create" id="landingCreate" type="button">' + esc(CONTENT.create) + '</button>' +
            '<p class="landing-note">' + esc(CONTENT.note) + '</p>' +
        '</div>';
    document.body.appendChild(el);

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
        pageParts().forEach(function (p) { p.inert = true; });
        requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add("in"); }); });
        setTimeout(function () { var b = document.getElementById("landingSignIn"); if (b) b.focus({ preventScroll: true }); }, 60);
    }

    function hideLanding() {
        if (el.hidden) return;
        el.classList.add("leaving");
        document.body.classList.remove("landing-open");
        pageParts().forEach(function (p) { p.inert = false; });
        if (typeof siteSeconds !== "undefined") siteSeconds = 0;   // the "Subscribe" pop-up counts from now, not from the landing page
        setTimeout(function () {
            el.hidden = true;
            el.classList.remove("leaving", "in");
            if (typeof measureSpacer === "function") measureSpacer();
            if (typeof measureMarquees === "function") measureMarquees();
        }, 400);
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
    document.getElementById("landingCreate").addEventListener("click", function () {
        if (typeof openSignIn === "function") openSignIn("up");
    });

    /* ---------- follows the account: signing in closes it, signing out brings it back ---------- */
    function onUser(user) {
        if (user) {
            write("localStorage", SIGNED_KEY, "1");
            hideLanding();
        } else {
            var hadAccount = read("localStorage", SIGNED_KEY) === "1";
            drop("localStorage", SIGNED_KEY);
            if (hadAccount && read("sessionStorage", GUEST_KEY) !== "1") {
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
