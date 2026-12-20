/* ===== MusicVerse: translucent layer =====
Sits on top of m3-expressive.js. It only changes fills, borders, blur and shadows.
Shapes, radii and the dynamic colours from the song stay exactly as they are. */
(function () {
    "use strict";

    var css = `
    /* knobs: raise a % for more readable / less glassy, lower it for more see-through */
    :root {
        --t-blur: 24px;       /* blur behind big panels */
        --t-sat: 1.5;         /* colour boost behind the blur, the Pixel look */
        --t-surface: 76%;     /* panels with lots of text: queue, mini player, menus, dialogs, landing card */
        --t-panel-lo: 68%;    /* small floating labels: toast, shuffle/repeat tip */
        --t-chip: 62%;        /* chips, buttons, header icon buttons, fields */
        --t-chip-hi: 78%;     /* hover / pressed / selected */
    }

    /* ---------- big panels: tonal fill + blur + hairline edge + soft top highlight ---------- */
    .mini, .queue, .pop-menu, .shist, .modal-card, .toast, .tip, .nudge,
    .plist.glass, .plcard, .picker.glass, .landing-card {
        background-color: color-mix(in srgb, var(--m-container-high) var(--t-surface), transparent) !important;
        -webkit-backdrop-filter: blur(var(--t-blur)) saturate(var(--t-sat));
        backdrop-filter: blur(var(--t-blur)) saturate(var(--t-sat));
        border: 1px solid color-mix(in srgb, var(--m-on-surface) 14%, transparent);
        box-shadow: inset 0 1px 0 color-mix(in srgb, var(--m-on-surface) 10%, transparent), 0 10px 30px rgba(0, 0, 0, .32);
    }
    .toast, .tip {
        background-color: color-mix(in srgb, var(--m-container-highest) var(--t-panel-lo), transparent) !important;
    }
    .landing-card {
        background-color: color-mix(in srgb, var(--m-container) calc(var(--t-surface) - 6%), transparent) !important;
        -webkit-backdrop-filter: blur(32px) saturate(1.6);
        backdrop-filter: blur(32px) saturate(1.6);
    }
    /* the volume pop-up lives inside the mini player, which already blurs: tint only, no second blur */
    .vol-pop {
        background-color: color-mix(in srgb, var(--m-container-highest) 84%, transparent) !important;
        -webkit-backdrop-filter: none; backdrop-filter: none;
        border-color: color-mix(in srgb, var(--m-on-surface) 14%, transparent);
    }

    /* ---------- header ---------- */
    .topbar {
        background: color-mix(in srgb, var(--m-container-high) var(--t-surface), transparent);
        -webkit-backdrop-filter: blur(var(--t-blur)) saturate(var(--t-sat));
        backdrop-filter: blur(var(--t-blur)) saturate(var(--t-sat));
    }

    .nav-toggle, .account-toggle, .search-toggle {
        background: color-mix(in srgb, var(--m-container-highest) var(--t-chip), transparent);
        border: 1px solid color-mix(in srgb, var(--m-on-surface) 10%, transparent);
    }
    .nav-toggle:hover, .account-toggle:hover, .search-toggle:hover {
        background: color-mix(in srgb, var(--m-primary-container) var(--t-chip-hi), transparent);
    }
    .account-toggle.signed-in { background: var(--m-primary); }
    .search input {
        background: color-mix(in srgb, var(--m-container-highest) var(--t-chip), transparent);
        border: 1px solid color-mix(in srgb, var(--m-on-surface) 12%, transparent);
    }
    .search input:focus {
        background: color-mix(in srgb, var(--m-container-high) var(--t-chip-hi), transparent);
        border-color: var(--m-primary);
    }

    /* ---------- chips (header + queue) ---------- */
    .chip, .q-chip {
    background: color-mix(in srgb, #000 13%, color-mix(in srgb, var(--m-container-highest) var(--t-chip), transparent));
    border: 1px solid color-mix(in srgb, var(--m-on-surface) 10%, transparent);
}
    .chip:hover, .q-chip:hover {
        background: color-mix(in srgb, var(--m-on-surface) 14%, color-mix(in srgb, var(--m-container-highest) var(--t-chip), transparent));
    }
    .chip.active, .q-chip.active {
        background: color-mix(in srgb, var(--m-primary-container) 90%, transparent);
        border-color: color-mix(in srgb, var(--m-primary) 40%, transparent);
    }

    /* ---------- buttons ---------- */
    .pill, .q-text, .sh-clear {
        background: color-mix(in srgb, var(--m-secondary-container) var(--t-chip), transparent);
        border: 1px solid color-mix(in srgb, var(--m-on-surface) 10%, transparent);
    }
    .pill:hover, .q-text:hover {
        background: color-mix(in srgb, var(--m-secondary-container) var(--t-chip-hi), transparent);
    }
    .pill:active { background: color-mix(in srgb, var(--m-secondary-container) 90%, transparent); }
    /* main actions stay solid like on a Pixel, so they remain the clear call to action */
    .pill.primary, .landing-actions .pill.primary { background: var(--m-primary); border-color: transparent; }
    .pill.danger { background: #b3261e; border-color: transparent; }
    .pill.google-btn { background: #fff; border-color: transparent; }
    .landing-actions .pill:not(.primary) {
        background: color-mix(in srgb, var(--m-secondary-container) var(--t-chip), transparent);
        border: 1px solid color-mix(in srgb, var(--m-on-surface) 12%, transparent);
    }

    /* music cards: colours untouched, only a little extra legibility */
    .tag { text-shadow: 0 1px 2px rgba(0, 0, 0, .35); }
    .art-badge, .art-menu {
        -webkit-backdrop-filter: blur(14px) saturate(1.3);
        backdrop-filter: blur(14px) saturate(1.3);
    }

    /* ---------- queue, lists, playlists ---------- */
    .q-item.current, .prow.current { background: color-mix(in srgb, var(--m-primary-container) 78%, transparent); }
    .pl-cover { background: color-mix(in srgb, var(--m-container-highest) 60%, transparent); }

    /* ---------- about, dialogs, fields ---------- */
    .about-link, .pick-row, .field {
        background: color-mix(in srgb, var(--m-container-highest) 55%, transparent);
        border: 1px solid color-mix(in srgb, var(--m-on-surface) 9%, transparent);
    }
    .about-link:hover, .pick-row:hover { background: color-mix(in srgb, var(--m-secondary-container) 72%, transparent); }
    .field:focus { background: color-mix(in srgb, var(--m-container-high) var(--t-chip-hi), transparent); border-color: var(--m-primary); }
    .modal {
        background: color-mix(in srgb, var(--m-surface) 40%, transparent);
        -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px);
    }

    /* ---------- landing page ---------- */
    .landing-backdrop {
        background: color-mix(in srgb, var(--m-surface) 46%, transparent);
        -webkit-backdrop-filter: blur(22px) saturate(1.3); backdrop-filter: blur(22px) saturate(1.3);
    }
    .landing-features li {
        background: color-mix(in srgb, var(--m-secondary-container) var(--t-chip), transparent);
        border: 1px solid color-mix(in srgb, var(--m-on-surface) 10%, transparent);
    }

    /* chip shape morph: finite pill radius + easing without overshoot, so no square flash */
    .chip, .q-chip {
        transition: border-radius .3s cubic-bezier(.2, 0, 0, 1), background .25s ease, color .25s ease;
    }

/* selected chips are a softer pill than the full-round M3 default */
.chip.active, .q-chip.active { border-radius: 20px; }

    /* ---------- accessibility and old browsers: fall back to solid ---------- */
    @media (prefers-reduced-transparency: reduce) {
        :root { --t-blur: 0px; --t-sat: 1; --t-surface: 97%; --t-panel-lo: 96%; --t-chip: 94%; --t-chip-hi: 100%; }
    }
    @supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
        :root { --t-surface: 94%; --t-panel-lo: 92%; --t-chip: 88%; --t-chip-hi: 96%; }
    }
 
        /* shuffle and repeat in the corners of the seek row: same look as the other mini player buttons */
    .mini-seek { gap: 6px; }
    .mini-seek .mini-shuffle, .mini-seek .mini-repeat {
        position: relative;
        flex: 0 0 auto; width: 34px; height: 34px;
        display: grid; place-items: center; padding: 0;
        border: 0; outline: 0; box-shadow: none;
        border-radius: 50%;
        background: transparent; color: var(--m-on-surface);
        cursor: pointer;
        transition: border-radius .35s var(--spring), background .2s;
    }
    .mini-seek .mini-shuffle:hover, .mini-seek .mini-repeat:hover {
        background: color-mix(in srgb, var(--m-on-surface) 12%, transparent);
    }
    /* on: soft rounded highlight, like before (no ring) */
    .mini-seek .mini-shuffle[aria-pressed="true"],
    .mini-seek .mini-repeat[data-mode="all"],
    .mini-seek .mini-repeat[data-mode="one"] {
        background: var(--m-secondary-container);
        color: var(--m-on-secondary-container);
        border-radius: 12px;
    }
    /* no ring after a tap or click; keyboard users still get one */
    .mini-seek .mini-shuffle:focus:not(:focus-visible),
    .mini-seek .mini-repeat:focus:not(:focus-visible) { outline: 0; }
    #miniDur { text-align: right; }

    /* volume pop-up: centered above the volume button */
    .vol-pop {
        left: 50%;
        right: auto;
        transform-origin: bottom center;
        transform: translate(-50%, 10px) scale(.85);
    }
    .vol-pop.open {
        transform: translate(-50%, 0) scale(1);
    }

        /* ---------- floating header (same glass as the mini player) ---------- */
.topbar {
    top: calc(4px + env(safe-area-inset-top));
    left: 0; right: 0;
    margin: 0 auto;
    width: min(1640px, calc(100% - 8px));
    padding: 10px 14px 10px 18px;
    border: 1px solid color-mix(in srgb, var(--m-on-surface) 14%, transparent);
    border-radius: 32px;
    box-shadow: inset 0 1px 0 color-mix(in srgb, var(--m-on-surface) 10%, transparent), 0 10px 30px rgba(0, 0, 0, .32);
    transition: box-shadow .3s ease;
}
.topbar.compact { padding-top: 8px; padding-bottom: 8px; }

/* touch screens: no sticky hover circle on mini player buttons, but a quick press highlight instead */
@media (hover: none) {
    .mini-controls button:hover { background: transparent; }
    .mini-controls .mini-play:hover { background: var(--m-primary); }
    .mini-seek .mini-shuffle:not([aria-pressed="true"]):hover,
    .mini-seek .mini-repeat[data-mode="off"]:hover { background: transparent; }

    .mini-controls button:not(.mini-play):active,
    .mini-seek .mini-shuffle:not([aria-pressed="true"]):active,
    .mini-seek .mini-repeat[data-mode="off"]:active {
        background: color-mix(in srgb, var(--m-on-surface) 12%, transparent);
    }
}

/* chip row stays inside the header padding, so chips never cross the rounded corners */
.topbar .chips {
    margin: -8px 0;
    padding: 8px 0;
}

/* header icon buttons: same look as the mini player buttons */
.topbar .nav-toggle, .topbar .account-toggle, .topbar .search-toggle {
    width: 40px; height: 40px;
    background: transparent;
    border: 0;
    border-radius: 50%;
    color: var(--m-on-surface);
}
.topbar .nav-toggle:hover, .topbar .account-toggle:hover, .topbar .search-toggle:hover {
    background: color-mix(in srgb, var(--m-on-surface) 12%, transparent);
    border-radius: 50%;
}
.topbar .account-toggle.signed-in,
.topbar .account-toggle.signed-in:hover { background: var(--m-primary); color: var(--m-on-primary); }

@media (max-width: 740px) {
.topbar { width: calc(100% - 8px); padding: 10px 12px 10px 14px; border-radius: 28px; }}`;

    var style = document.createElement("style");
    style.id = "translucent-theme";
    style.textContent = css;
    document.head.appendChild(style);
})();