/* ===== Shared song links (?song=...): start playing even on phones =====
   Phones block audio until the person touches the page. This version:
   - tries to play as soon as the landing page is closed (works on desktop),
   - and if the browser refuses, the next tap anywhere on the page starts the song,
   - and tapping "Listen as guest" on the landing page starts it right in that tap. */
(function () {
    "use strict";
    var key = null;
    try { key = new URLSearchParams(location.search).get("song"); } catch (e) { }
    if (!key) return;
    try { history.replaceState(null, "", location.pathname + location.hash); } catch (e) { }   // refreshing will not replay it

    var done = false, timer = 0;

    function cleanup() {
        done = true;
        clearInterval(timer);
        ["click", "keydown"].forEach(function (t) { document.removeEventListener(t, onGesture, true); });
    }

    function begin() {
        var p = byKey.get(key);
        if (!p) { cleanup(); toast("That song link doesn't match any song."); return; }
        if (view !== "home") showView("home");
        activeCategory = "All";
        chipsEl.querySelectorAll(".chip").forEach(function (c) { c.classList.toggle("active", c.dataset.cat === "All"); });
        searchInput.value = "";
        filterSongs();
        applyScope(p);
        players.forEach(function (o) { if (o !== p) resetPlayer(o); });
        ensureInQueue(p);
        lastLogged = null;
        p.card.scrollIntoView({ behavior: "smooth", block: "center" });
        var r = p.audio.play();
        if (r && r.then) {
            r.then(cleanup).catch(function () { toast("Tap anywhere to play \u201C" + p.title + "\u201D", p); });   // blocked: the next tap starts it
        } else cleanup();
    }

    // The tap itself is what the browser needs, so the song starts inside it
    function onGesture(e) {
        if (done) return;
        var landing = document.getElementById("landing");
        if (landing && !landing.hidden && !(e.target.closest && e.target.closest("#landingGuest"))) return;   // only "Listen as guest" counts on the landing page
        clearInterval(timer);
        begin();
    }
    document.addEventListener("click", onGesture, true);
    document.addEventListener("keydown", onGesture, true);

    // No landing page (returning visitor): try right away; it works wherever the browser allows it
    timer = setInterval(function () {
        var landing = document.getElementById("landing");
        if (landing && !landing.hidden) return;
        clearInterval(timer);
        begin();
    }, 300);
})();
