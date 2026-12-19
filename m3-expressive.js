/* ===== MusicVerse: Material 3 Expressive layer =====
   - Dynamic colour: a tonal palette is built from the playing song's colour (logo blue when nothing plays)
   - Expressive shapes: buttons, chips and the play button morph shape on press / state change
   - Thick sliders with a vertical handle (seek + volume), springy motion, tonal surfaces */
(function () {
    "use strict";

    var LOGO_SEED = "#305671";

    /* ---------- fonts ---------- */
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Roboto+Flex:wght@400;500;700;900&display=swap";
    document.head.appendChild(link);

    /* ---------- styles ---------- */
    var roles = ["primary", "on-primary", "primary-container", "on-primary-container", "secondary-container",
        "on-secondary-container", "tertiary", "surface", "container", "container-high", "container-highest",
        "on-surface", "on-surface-variant", "outline", "track"];
    var props = roles.map(function (r) {
        return "@property --m-" + r + " { syntax: '<color>'; inherits: true; initial-value: #305671; }";
    }).join("\n");

    var css = props + `
:root {
    --spring: cubic-bezier(.34, 1.56, .64, 1);
    --spring-soft: cubic-bezier(.22, 1.25, .36, 1);
    --m-primary: #a6c8e6; --m-on-primary: #0b2638; --m-primary-container: #214a66; --m-on-primary-container: #d2e8ff;
    --m-secondary-container: #2f3f4b; --m-on-secondary-container: #dbe6ef; --m-tertiary: #cdbbf0;
    --m-surface: #101418; --m-container: #171c21; --m-container-high: #20262c; --m-container-highest: #2a313a;
    --m-on-surface: #e6eaee; --m-on-surface-variant: #b9c2cb; --m-outline: #7f8993; --m-track: #3a4651;
    transition: --m-primary .8s ease, --m-on-primary .8s ease, --m-primary-container .8s ease, --m-on-primary-container .8s ease,
        --m-secondary-container .8s ease, --m-on-secondary-container .8s ease, --m-container .8s ease,
        --m-container-high .8s ease, --m-container-highest .8s ease, --m-track .8s ease, --m-tertiary .8s ease;
}
body, button, input { font-family: "Roboto Flex", "Open Sans", system-ui, sans-serif; }
.brand h1, .page-head h2, .landing-title { font-family: "Roboto Flex", "Open Sans", sans-serif; font-weight: 900; letter-spacing: -.02em; }
.card h2 { font-weight: 700; letter-spacing: -.01em; }

/* surfaces: tonal containers instead of glass tint */
.glass, .mini, .queue, .vol-pop, .pop-menu, .shist, .toast, .nudge, .tip {
    background-image: none !important;
    background-color: color-mix(in srgb, var(--m-container-high) 92%, transparent) !important;
    border-color: color-mix(in srgb, var(--m-outline) 30%, transparent);
    color: var(--m-on-surface);
}
.topbar { background: color-mix(in srgb, var(--m-surface) 78%, transparent); }
.mini { border-radius: 32px; background-color: color-mix(in srgb, var(--m-container-high) 94%, transparent) !important; }
.queue { border-radius: 32px; }
.modal-card { border-radius: 32px; background-color: var(--m-container-high) !important; }
.pop-menu { border-radius: 22px; }
.pm-item { border-radius: 14px; }
.pm-item.on { background: var(--m-secondary-container); color: var(--m-on-secondary-container); }
.toast, .nudge, .tip { border-radius: 18px; }
.plist, .picker, .plcard { border-radius: 28px; }
.pl-cover { border-radius: 20px; }

/* search: pill search bar */
.search input { height: 52px; border-radius: 999px; background: var(--m-container-highest); color: var(--m-on-surface); padding-left: 52px; transition: background .3s, border-radius .3s var(--spring); }
.search input:focus { background: var(--m-container-high); border-color: var(--m-primary); }
.icon-search, .search input::placeholder { color: var(--m-on-surface-variant); }

/* chips: square-ish when off, full pill when selected (shape morph) */
.chip { border-radius: 12px; background: var(--m-container-highest); color: var(--m-on-surface-variant); font-weight: 500; padding: 8px 16px;
    transition: border-radius .35s var(--spring), background .3s, color .3s; }
.chip:hover { background: color-mix(in srgb, var(--m-on-surface) 12%, var(--m-container-highest)); }
.chip.active { border-radius: 999px; background: var(--m-primary-container); color: var(--m-on-primary-container); font-weight: 700; }

/* buttons */
.pill { border-radius: 999px; background: var(--m-secondary-container); color: var(--m-on-secondary-container); font-weight: 700;
    transition: border-radius .3s var(--spring), background .25s, transform .3s var(--spring); }
.pill:hover { background: color-mix(in srgb, var(--m-on-secondary-container) 12%, var(--m-secondary-container)); }
.pill:active { border-radius: 14px; }
.pill.primary { background: var(--m-primary); color: var(--m-on-primary); }
.pill.primary:hover { background: color-mix(in srgb, var(--m-on-primary) 10%, var(--m-primary)); }
.pill.danger { background: #b3261e; color: #fff; }
.nav-toggle, .account-toggle, .search-toggle { background: var(--m-container-highest); color: var(--m-on-surface); transition: border-radius .35s var(--spring), background .25s; }
.nav-toggle:hover, .account-toggle:hover, .search-toggle:hover { border-radius: 14px; background: var(--m-primary-container); }
.account-toggle.signed-in { background: var(--m-primary); color: var(--m-on-primary); }

/* cards */
.card { border-radius: 32px; border: 0; }
.card.current { box-shadow: 0 16px 40px rgba(0, 0, 0, .5); }.art { border-radius: 24px; }
.tag { border-radius: 10px; font-weight: 500; }
.art-badge, .art-menu { border: 0; border-radius: 14px; transition: border-radius .4s var(--spring), opacity .25s, transform .3s var(--spring); }
.card.playing .art-badge { border-radius: 50%; }
.art-menu:hover { border-radius: 50%; }

/* mini player */
.mini-art { border-radius: 14px; }
.mini-controls button { border-radius: 50%; color: var(--m-on-surface); transition: border-radius .35s var(--spring), background .2s; }
.mini-controls button:hover { background: color-mix(in srgb, var(--m-on-surface) 12%, transparent); }
.mini-controls .mini-play { width: 44px; height: 44px; background: var(--m-primary); color: var(--m-on-primary); }
.mini.playing .mini-play { border-radius: 16px; }
.mini-shuffle[aria-pressed="true"], .mini-repeat[data-mode="all"], .mini-repeat[data-mode="one"] {
    background: var(--m-secondary-container); color: var(--m-on-secondary-container); border-radius: 12px; }
.mini-time, .mini-artist, .q-artist, .pr-sub { color: var(--m-on-surface-variant); }

/* sliders: thick track + vertical handle with a gap */
.progress, .vol-slider { border-radius: 999px; }
.mini-progress { height: 12px; }
.vol-pop .vol-slider { height: 16px; }
.mini-progress::-webkit-slider-thumb, .vol-pop .vol-slider::-webkit-slider-thumb {
    width: 5px; height: 28px; margin-top: -8px; border-radius: 3px; background: var(--m-primary);
    box-shadow: none; transition: width .2s var(--spring); }
.vol-pop .vol-slider::-webkit-slider-thumb { height: 32px; margin-top: -8px; }
.mini-progress::-moz-range-thumb, .vol-pop .vol-slider::-moz-range-thumb {
    width: 5px; height: 28px; border-radius: 3px; background: var(--m-primary); border: 0; box-shadow: none; }
.mini-progress:active::-webkit-slider-thumb, .vol-slider:active::-webkit-slider-thumb { width: 3px; }
.vol-pop { border-radius: 28px; }

/* queue */
.q-item { border-radius: 20px; }
.q-item.current { background: var(--m-primary-container); color: var(--m-on-primary-container); }
.q-item.current .q-artist { color: var(--m-on-primary-container); opacity: .8; }
.q-art, .pr-art { border-radius: 14px; }
.q-item.dragging { background: var(--m-container-highest); }
.q-chip { border-radius: 12px; background: var(--m-container-highest); color: var(--m-on-surface-variant); font-weight: 500; padding: 8px 16px;
    transition: border-radius .35s var(--spring), background .3s, color .3s; }
.q-chip:hover { background: color-mix(in srgb, var(--m-on-surface) 12%, var(--m-container-highest)); }
.q-chip.active { border-radius: 999px; background: var(--m-primary-container); color: var(--m-on-primary-container); font-weight: 700; }
.q-switch { width: 34px; height: 20px; background: var(--m-container-highest); box-shadow: inset 0 0 0 2px var(--m-outline); }
.q-switch::after { top: 4px; left: 4px; width: 12px; height: 12px; background: var(--m-outline); transition: transform .3s var(--spring), width .2s, height .2s; }
.q-auto[aria-checked="true"] .q-switch { background: var(--m-primary); box-shadow: none; }
.q-auto[aria-checked="true"] .q-switch::after { background: var(--m-on-primary); width: 14px; height: 14px; top: 3px; transform: translateX(14px); }
.q-text { background: var(--m-secondary-container); color: var(--m-on-secondary-container); }
.prow { border-radius: 20px; }
.prow.current { background: var(--m-primary-container); color: var(--m-on-primary-container); }

/* text fields */
.field { border-radius: 16px; background: var(--m-container-highest); color: var(--m-on-surface); }
.field:focus { border-color: var(--m-primary); }
.pick-row { border-radius: 16px; background: var(--m-container-highest); color: var(--m-on-surface); }

@media (pointer: coarse) {
  .mini-controls button { width: 38px; height: 38px; }
  .mini-controls .mini-play { width: 44px; height: 44px; }
  .q-act, .q-icon { width: 40px; height: 40px; }
  .q-handle { width: 36px; height: 44px; }
  .chip, .q-chip { padding: 10px 16px; }
  .sh-x { width: 36px; height: 36px; }
}
  
/* pop-ups (subscribe / sign in / suggest a song): bottom-right on big displays */
@media (min-width: 1101px) {
    .nudges { left: auto; right: max(16px, env(safe-area-inset-right)); }
    .nudge { transform: translateX(16px); }
}

/* wavy seekbar: a canvas draws the wave, the real slider sits on top with a transparent track */
.wave-wrap { position: relative; flex: 1; min-width: 0; height: 24px; }
.wave-wrap canvas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.wave-wrap .mini-progress { position: absolute; inset: 0; width: 100%; height: 24px; margin: 0; background: transparent !important; }
.wave-wrap .mini-progress::-webkit-slider-thumb { margin-top: -2px; }

/* ---- landing ---- */
body { color: var(--m-on-surface); }
.landing-backdrop { background: color-mix(in srgb, var(--m-surface) 62%, transparent); }
.landing-card { border-radius: 44px; border: 0; background-color: var(--m-container) !important; box-shadow: 0 24px 70px rgba(0,0,0,.5); }
.landing-title { color: var(--m-on-surface); }
.landing-text { color: var(--m-on-surface-variant); }
.landing-text.dim, .landing-note { color: var(--m-outline); }
.landing-features li { border: 0; border-radius: 10px; box-shadow: none; font-weight: 500; background: var(--m-secondary-container); color: var(--m-on-secondary-container); }
.landing-actions .pill { height: 56px; padding: 0 24px; border: 0; border-radius: 999px; box-shadow: none; transition: border-radius .3s var(--spring), background .25s; }
.landing-actions .pill:active { border-radius: 18px; }
.landing-actions .pill.primary { background: var(--m-primary); color: var(--m-on-primary); }
.landing-actions .pill:not(.primary) { border: 0; background: var(--m-secondary-container); color: var(--m-on-secondary-container); }

/* ---- pages, dialogs, small parts ---- */
.brand, .brand h1, .page-head h2, .picker-head, .modal-card h3, .about-title, .nudge-title, .pm-item,
.pr-title, .pl-name, .q-title, .mini-title { color: var(--m-on-surface); }
.pr-when, .pl-count, .pick-count, .page-empty, .page-empty-row, .modal-sub, .q-empty, .q-subhead,
#qCount, .sh-head, .nudge-text, .empty { color: var(--m-on-surface-variant); }
.prow.current .pr-title, .prow.current .pr-sub, .prow.current .pr-when,
.q-item.current .q-title { color: var(--m-on-primary-container); }
@media (hover: hover) {
  .prow:not(.current):hover, .q-item:not(.current):hover, .sh-item:hover { background: color-mix(in srgb, var(--m-on-surface) 8%, transparent); }
  .plcard:hover { border-radius: 40px; }
}
.plcard { transition: transform .25s ease, border-radius .35s var(--spring); }
.pl-cover { background: var(--m-container-highest); }
.pl-cover.empty { color: var(--m-outline); }
.modal { background: color-mix(in srgb, var(--m-surface) 55%, transparent); }
.about-link { border-radius: 18px; background: var(--m-container-highest); color: var(--m-on-surface); transition: border-radius .3s var(--spring), background .2s; }
.about-link:hover { border-radius: 26px; background: var(--m-secondary-container); }
.pill.google-btn { background: #fff; color: #1f1f1f; }
.pill.google-btn:hover { background: #f1f3f4; }
.auth-or { color: var(--m-outline); }
.auth-or::before, .auth-or::after { background: color-mix(in srgb, var(--m-outline) 40%, transparent); }
.auth-msg { color: #f2b8b5; }
.auth-msg.ok { color: var(--m-tertiary); }
.link-btn { color: var(--m-primary); }
.nudge-x, .sh-x, .q-icon, .q-act, .q-handle { color: var(--m-on-surface-variant); }
.sh-clear { background: var(--m-secondary-container); color: var(--m-on-secondary-container); }

/* ---- wavy border frames: drawn outside the playing music card and the landing card ---- */
.card { position: relative; overflow: visible; }   /* visible so the wave can sit outside the card; the album art clips itself */
.border-wave { position: absolute; left: 0; top: 0; width: 0; height: 0; display: none; pointer-events: none; z-index: 4; }
.card.current .border-wave, .landing-card .border-wave { display: block; }
.card .border-wave { opacity: 0; transition: opacity .3s ease; }
.card.current .border-wave { opacity: 1; }
.landing-card > canvas.border-wave { grid-column: auto; grid-row: auto; }   /* in the landscape grid layout, measure from the whole card */
html, body { overflow-x: hidden; overflow-x: clip; }
.landing { overflow: visible; }
.landing-backdrop { inset: -100vmax; }

:focus-visible { outline-color: var(--m-primary); }
/* no square flash: pills keep their shape when pressed, and hover shape changes only happen with a real mouse */
.pill:active, .landing-actions .pill:active { border-radius: 999px; }
.pill:active { background: color-mix(in srgb, var(--m-on-secondary-container) 18%, var(--m-secondary-container)); }
.pill.primary:active, .landing-actions .pill.primary:active { background: color-mix(in srgb, var(--m-on-primary) 18%, var(--m-primary)); }
@media (hover: none) {
  .nav-toggle:hover, .account-toggle:hover, .search-toggle:hover { border-radius: 50%; background: var(--m-container-highest); }
  .account-toggle.signed-in:hover { background: var(--m-primary); }
  .about-link:hover { border-radius: 18px; background: var(--m-container-highest); }
  .plcard:hover { border-radius: 28px; }
  .art-menu:hover { border-radius: 14px; }
}
@media (prefers-reduced-motion: reduce) { :root { transition: none; } }`;
    var style = document.createElement("style");
    style.id = "m3-expressive";
    style.textContent = css;
    document.head.appendChild(style);

    /* ---------- dynamic colour: tonal palette from a seed colour ---------- */
    function parse(c) {
        var m = String(c).match(/rgba?\(\s*(\d+)[ ,]+(\d+)[ ,]+(\d+)/);
        if (m) return [+m[1], +m[2], +m[3]];
        var n = parseInt(String(c).replace("#", ""), 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    }
    function toHsl(rgb) {
        var r = rgb[0] / 255, g = rgb[1] / 255, b = rgb[2] / 255;
        var max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min, h = 0;
        var l = (max + min) / 2, s = d ? d / (1 - Math.abs(2 * l - 1)) : 0;
        if (d) {
            if (max === r) h = ((g - b) / d) % 6; else if (max === g) h = (b - r) / d + 2; else h = (r - g) / d + 4;
            h *= 60; if (h < 0) h += 360;
        }
        return [h, s];
    }
    function hsl(h, s, l) { return "hsl(" + Math.round(h % 360) + " " + Math.round(s * 100) + "% " + Math.round(l * 100) + "%)"; }

    function palette(seed) {
        var hs = toHsl(parse(seed)), h = hs[0], s = Math.max(.18, Math.min(.8, hs[1]));
        return {
            "primary": hsl(h, s, .78), "on-primary": hsl(h, s * .8, .16),
            "primary-container": hsl(h, s * .75, .30), "on-primary-container": hsl(h, .9, .9),
            "secondary-container": hsl(h, Math.min(s, .3), .27), "on-secondary-container": hsl(h, .3, .9),
            "tertiary": hsl(h + 60, Math.min(s, .5), .78),
            "surface": hsl(h, .2, .08), "container": hsl(h, .2, .11), "container-high": hsl(h, .2, .15),
            "container-highest": hsl(h, .18, .2), "on-surface": hsl(h, .12, .91),
            "on-surface-variant": hsl(h, .1, .76), "outline": hsl(h, .08, .56), "track": hsl(h, .2, .32)
        };
    }

    function applyM3() {
        var seed = (typeof current !== "undefined" && current && current.grad) ? current.grad[0] : LOGO_SEED;
        var v = palette(seed);
        var root = document.documentElement.style;
        Object.keys(v).forEach(function (k) { root.setProperty("--m-" + k, v[k]); });
    }

    // gives one element (the card menu) a song's palette; with no song it follows the page again
    window.mvPaletteFor = function (el, song) {
        var v = song && song.grad ? palette(song.grad[0]) : null;
        roles.forEach(function (k) {
            if (v) el.style.setProperty("--m-" + k, v[k]); else el.style.removeProperty("--m-" + k);
        });
    };

    /* hook into the player: recolour whenever the current song changes */
    if (typeof refreshNowPlaying === "function") {
        var original = refreshNowPlaying;
        refreshNowPlaying = function () { original.apply(this, arguments); applyM3(); };
    }

    /* sliders: filled part uses the tonal primary, track uses the tonal track */
    if (typeof fill === "function") {
        fill = function (input, pct) {
            input.style.background = "linear-gradient(90deg, var(--m-primary) " + pct + "%, var(--m-track) " + pct + "%)";
        };
        if (typeof miniVolume !== "undefined") fill(miniVolume, miniVolume.value * 100);
        if (typeof syncMiniProgress === "function") syncMiniProgress();
    }

    /* ---------- wavy seekbar (Pixel style): wave while playing, flattens when paused ---------- */
    (function wavySeekbar() {
        if (typeof miniProgress === "undefined" || typeof mini === "undefined") return;
        var wrap = document.createElement("div");
        wrap.className = "wave-wrap";
        var cv = document.createElement("canvas");
        miniProgress.parentNode.insertBefore(wrap, miniProgress);
        wrap.appendChild(cv);
        wrap.appendChild(miniProgress);
        var ctx = cv.getContext("2d");
        var WAVE = 20, AMP = 3, STROKE = 4, GAP = 7;   // wavelength, height, line thickness, space around the handle (px)
        var amp = 0, phase = 0, last = 0, lastKey = "";
        var calm = window.matchMedia("(prefers-reduced-motion: reduce)");

        function frame(t) {
            requestAnimationFrame(frame);
            var w = wrap.clientWidth, h = wrap.clientHeight;
            if (!w || document.hidden) return;
            if (!mini.classList.contains("show")) return;
            var dt = Math.min(50, t - last) / 1000; last = t;
            var playing = mini.classList.contains("playing") && !calm.matches;
            amp += ((playing ? AMP : 0) - amp) * Math.min(1, dt * 6);   // eases between wavy and flat
            if (playing) phase += dt * 6;
            var p = (+miniProgress.value || 0) / 100;
            var cs = getComputedStyle(document.documentElement);
            var on = cs.getPropertyValue("--m-primary"), off = cs.getPropertyValue("--m-track");
            var key = [w, p.toFixed(4), amp.toFixed(2), phase.toFixed(2), on, off].join("|");
            if (key === lastKey) return;
            lastKey = key;
            var dpr = window.devicePixelRatio || 1;
            if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, w, h);
            ctx.lineCap = "round"; ctx.lineWidth = STROKE;
            var mid = h / 2, x = Math.max(STROKE / 2, p * w);
            // played part: sine wave
            ctx.strokeStyle = on; ctx.beginPath();
            var end = Math.max(STROKE / 2, x - GAP);
            for (var i = STROKE / 2; i <= end; i += 1) {
                var y = mid + amp * Math.sin((i / WAVE) * Math.PI * 2 - phase);
                if (i === STROKE / 2) ctx.moveTo(i, y); else ctx.lineTo(i, y);
            }
            ctx.stroke();
            // remaining part: straight line
            if (x + GAP < w - STROKE / 2) {
                ctx.strokeStyle = off; ctx.beginPath();
                ctx.moveTo(x + GAP, mid); ctx.lineTo(w - STROKE / 2, mid); ctx.stroke();
            }
        }
        requestAnimationFrame(frame);
    })();

    /* ---------- wavy border: a complete wavy loop OUTSIDE the playing music card and the landing card ---------- */
    (function borderWaves() {
        var calm = window.matchMedia("(prefers-reduced-motion: reduce)");

        // points of a rounded-rectangle outline, clockwise from the top centre, each with its outward normal
        function outline(w, h, cardR, inset) {
            var W = w - 2 * inset, H = h - 2 * inset;
            var r = Math.max(4, Math.min(cardR - inset, W / 2 - 1, H / 2 - 1));
            var pts = [], s = 0, step = 2;
            function add(x, y, nx, ny) { pts.push({ x: x + inset, y: y + inset, nx: nx, ny: ny, s: s }); }
            function line(x1, y1, x2, y2, nx, ny) {
                var len = Math.hypot(x2 - x1, y2 - y1), n = Math.max(1, Math.round(len / step));
                for (var i = 0; i < n; i++) { add(x1 + (x2 - x1) * i / n, y1 + (y2 - y1) * i / n, nx, ny); s += len / n; }
            }
            function arc(cx, cy, a0) {
                var len = Math.PI * r / 2, n = Math.max(2, Math.round(len / step));
                for (var i = 0; i < n; i++) {
                    var a = a0 + (Math.PI / 2) * i / n;
                    add(cx + r * Math.cos(a), cy + r * Math.sin(a), Math.cos(a), Math.sin(a)); s += len / n;
                }
            }
            line(W / 2, 0, W - r, 0, 0, -1);
            arc(W - r, r, -Math.PI / 2);
            line(W, r, W, H - r, 1, 0);
            arc(W - r, H - r, 0);
            line(W - r, H, r, H, 0, 1);
            arc(r, H - r, Math.PI / 2);
            line(0, H - r, 0, r, -1, 0);
            arc(r, r, Math.PI);
            line(r, 0, W / 2, 0, 0, -1);
            return { pts: pts, len: s };
        }

        // avail() = how many pixels of free space there are around the card (the grid gap, or the landing padding)
        function makeItem(el, avail) {
            var cv = document.createElement("canvas");
            cv.className = "border-wave"; cv.setAttribute("aria-hidden", "true");
            el.appendChild(cv);
            return { el: el, cv: cv, ctx: cv.getContext("2d"), avail: avail, geo: null, look: null, geoKey: "", key: "" };
        }

        // The canvas is bigger than the card by P on every side. The wave runs "space" px outside the card edge, and the
        // thickness, wave height and spacing scale with the card's width. P is kept inside the gap so the wave never touches a neighbour.
        function geometry(it) {
            var w = it.el.clientWidth, h = it.el.clientHeight;
            if (!w || !h) return false;
            var cardR = parseFloat(getComputedStyle(it.el).borderTopLeftRadius) || 24;
            var avail = it.avail();
            var k = [w, h, cardR, avail].join("|");
            if (k !== it.geoKey) {
                var stroke = Math.min(5, Math.max(3, Math.round(w / 110)));
                var amp = stroke * 0.55, half = stroke / 2 + amp + 1;
                var space = Math.max(2, Math.min(Math.max(4, Math.round(stroke * 1.5)), avail - 2 - half));
                var P = Math.ceil(space + half), cw = w + 2 * P, ch = h + 2 * P;
                var geo = outline(cw, ch, cardR + P, P - space);
                var count = Math.max(8, Math.round(geo.len / Math.max(14, w / 22)));   // whole number of waves, so the loop closes seamlessly
                it.look = { w: cw, h: ch, stroke: stroke, amp: amp, wave: geo.len / count };
                it.geo = geo;
                it.cv.style.left = it.cv.style.top = -P + "px";
                it.cv.style.width = cw + "px"; it.cv.style.height = ch + "px";
                it.geoKey = k;
            }
            return true;
        }

        function paint(it, k, phase, color) {
            var L = it.look, pts = it.geo.pts, ctx = it.ctx, dpr = window.devicePixelRatio || 1;
            if (it.cv.width !== Math.round(L.w * dpr) || it.cv.height !== Math.round(L.h * dpr)) {
                it.cv.width = Math.round(L.w * dpr); it.cv.height = Math.round(L.h * dpr);
            }
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, L.w, L.h);
            ctx.lineJoin = "round"; ctx.lineWidth = L.stroke; ctx.strokeStyle = color;
            ctx.beginPath();
            for (var i = 0; i < pts.length; i++) {
                var q = pts[i], o = L.amp * k * Math.sin(q.s / L.wave * 2 * Math.PI - phase);
                var px = q.x + q.nx * o, py = q.y + q.ny * o;
                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.stroke();
        }

        var gridGap = function (el) {
            var cs = getComputedStyle(el.parentElement);
            return Math.min(parseFloat(cs.columnGap) || 14, parseFloat(cs.rowGap) || 14);
        };
        var cards = [];
        if (typeof players !== "undefined") players.forEach(function (p) {
            var it = makeItem(p.card, function () { return gridGap(p.card); }); it.p = p; cards.push(it);
        });

        var landing = document.getElementById("landing"), lcard = document.getElementById("landingCard");
        var land = lcard ? makeItem(lcard, function () { return 16; }) : null;   // the landing screen keeps at least 16px free around the card

        var ease = 0, cphase = 0, lphase = 0, last = 0;
        function frame(t) {
            requestAnimationFrame(frame);
            if (document.hidden) return;
            if (typeof current !== "undefined" && !current && (!landing || landing.hidden)) return;
            var dt = Math.min(50, t - last) / 1000; last = t;
            var color = getComputedStyle(document.documentElement).getPropertyValue("--m-primary");
            var cur = (typeof current !== "undefined") ? current : null;
            var playing = !!(cur && !cur.audio.paused) && !calm.matches;
            ease += ((playing ? 1 : 0) - ease) * Math.min(1, dt * 6);   // waves while playing, settles to a plain line when paused
            if (playing) cphase += dt * 6;
            if (!calm.matches) lphase += dt * 6;

            if (land && landing && !landing.hidden && geometry(land)) paint(land, calm.matches ? 0 : 1, lphase, color);

            cards.forEach(function (it) {
                if (it.p !== cur || !geometry(it)) return;
                var key = [it.geoKey, ease.toFixed(2), cphase.toFixed(2), color].join("|");
                if (key === it.key) return;
                it.key = key;
                paint(it, ease, cphase, color);
            });
        }
        requestAnimationFrame(frame);
    })();

    applyM3();
})();