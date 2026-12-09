/* Share-page maker. Open your site with  ?makeshare  (for example http://localhost:5000/?makeshare), click the button,
   choose your project folder, and it writes s/<song>.html for every song. Then deploy. Chrome or Edge on a computer only. */
(function () {
    "use strict";
    if (!/[?&]makeshare\b/.test(location.search)) return;   // normal visitors never see this

    var SITE = "https://musicverse0007.web.app";
    var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };

    function page(s) {
        var slug = s.audio.replace(/\.mp3$/i, "");
        var title = esc(s.title), desc = esc(s.artist + " \u00B7 Listen on MusicVerse");
        var go = "/?song=" + encodeURIComponent(s.audio);
        return '<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8">\n' +
            '<meta name="viewport" content="width=device-width,initial-scale=1">\n' +
            "<title>" + title + " \u00B7 MusicVerse</title>\n" +
            '<meta name="description" content="' + desc + '">\n' +
            '<meta property="og:type" content="music.song">\n' +
            '<meta property="og:site_name" content="Into The MusicVerse">\n' +
            '<meta property="og:title" content="' + title + '">\n' +
            '<meta property="og:description" content="' + desc + '">\n' +
            '<meta property="og:url" content="' + SITE + "/s/" + encodeURIComponent(slug) + '.html">\n' +
            '<meta property="og:image" content="' + SITE + "/" + encodeURI(s.image) + '">\n' +
            '<meta property="og:image:alt" content="' + title + ' album art">\n' +
            '<meta name="twitter:card" content="summary">\n' +
            "<script>location.replace(" + JSON.stringify(go) + ")<\/script>\n" +
            '</head><body><noscript><a href="' + go + '">Open ' + title + "</a></noscript></body></html>";
    }

    var btn = document.createElement("button");
    btn.textContent = "Make share pages";
    btn.style.cssText = "position:fixed;top:12px;left:50%;transform:translateX(-50%);z-index:9999;padding:12px 20px;border:0;border-radius:999px;background:#fff;color:#000;font:700 14px system-ui;cursor:pointer";
    document.body.appendChild(btn);

    btn.onclick = async function () {
        if (!window.showDirectoryPicker) { alert("Use Chrome or Edge on a computer."); return; }
        try {
            var root = await showDirectoryPicker({ mode: "readwrite" });   // pick the folder that holds index.html
            var dir = await root.getDirectoryHandle("s", { create: true });
            for (var i = 0; i < SONGS.length; i++) {
                var f = await dir.getFileHandle(SONGS[i].audio.replace(/\.mp3$/i, "") + ".html", { create: true });
                var w = await f.createWritable();
                await w.write(page(SONGS[i]));
                await w.close();
            }
            btn.textContent = "Done: " + SONGS.length + " pages written to /s";
        } catch (e) { if (e.name !== "AbortError") alert("Failed: " + e.message); }
    };
})();