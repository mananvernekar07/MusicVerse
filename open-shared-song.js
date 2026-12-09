/* Shared song links (?song=...). Phones block sound until the person taps, so: try now;
   if blocked, show the song in the mini player and start it on the next tap. */
(function () {
    "use strict";
    var key = null;
    try { key = new URLSearchParams(location.search).get("song"); } catch (e) { }
    if (!key) return;
    try { history.replaceState(null, "", location.pathname + location.hash); } catch (e) { }

    var done = false, prepared = false, timer = 0;

    function stop() {
        done = true;
        clearInterval(timer);
        ["click", "keydown"].forEach(function (t) { document.removeEventListener(t, onGesture, true); });
    }

    function begin() {
        var p = byKey.get(key);
        if (!p) { stop(); toast("That song link doesn't match any song."); return; }
        if (!prepared) {
            prepared = true;
            if (view !== "home") showView("home");
            activeCategory = "All";
            chipsEl.querySelectorAll(".chip").forEach(function (c) { c.classList.toggle("active", c.dataset.cat === "All"); });
            searchInput.value = "";
            filterSongs();
            applyScope(p);
            p.card.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        players.forEach(function (o) { if (o !== p) resetPlayer(o); });
        ensureInQueue(p);
        lastLogged = null;
        var r = p.audio.play();
        if (r && r.then) r.then(stop, function () {
            current = p; refreshNowPlaying();                       // song shows in the mini player, paused
            toast("Tap anywhere to play \u201C" + p.title + "\u201D", p);
        });
        else stop();
    }

    function onGesture(e) {
        if (done) return;
        if (e.target.closest && e.target.closest(".mini, .queue, .card, #popMenu, #modal")) { stop(); return; }   // they are using the player themselves
        var l = document.getElementById("landing");
        if (l && !l.hidden && !(e.target.closest && e.target.closest("#landingGuest"))) return;   // on the landing page only "Listen as guest" counts
        clearInterval(timer);
        begin();
    }
    document.addEventListener("click", onGesture, true);
    document.addEventListener("keydown", onGesture, true);

    // No landing page (returning visitor) or it just closed: try right away
    timer = setInterval(function () {
        var l = document.getElementById("landing");
        if (l && !l.hidden) return;
        clearInterval(timer);
        begin();
    }, 300);
})();