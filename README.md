<div align="center">

<img src="logo.png" alt="MusicVerse logo" width="140">

# MusicVerse

**Immersive 16D and 8D audio and remixes in one place.**
A **Material 3 Expressive** look with a **translucent glass layer** on top: a floating header and mini player, colours that adapt to the song you're playing, frosted panels, shape-morphing buttons, a wavy seekbar, a wavy frame around the playing card, YouTube-style keyboard shortcuts and album-art previews when you share a song link.

[![Live](https://img.shields.io/badge/Live-musicverse0007.web.app-305671?style=for-the-badge)](https://musicverse0007.web.app/)
[![Release](https://img.shields.io/github/v/release/mananvernekar07/MusicVerse?style=for-the-badge)](https://github.com/mananvernekar07/MusicVerse/releases)

*Put on your headphones, pick a song and press play.*

</div>

---

## 📸 Screenshots

<div align="center">

| Home | Now playing |
|:---:|:---:|
| <img src="screenshots/home.png" alt="Home with floating header, song cards and genre chips" width="420"> | <img src="screenshots/mini-player.png" alt="Mini player with wavy seekbar" width="420"> |

| Queue | Playlists |
|:---:|:---:|
| <img src="screenshots/queue.png" alt="Editable queue" width="420"> | <img src="screenshots/playlists.png" alt="Playlists page" width="420"> |

| Landing | Mobile |
|:---:|:---:|
| <img src="screenshots/landing.png" alt="Landing screen" width="420"> | <img src="screenshots/mobile.png" alt="Mobile layout" width="200"> |

</div>

---

## ✨ Features

### Listening
- **16D and 8D audio** library, best with headphones
- **Floating mini player** with play/pause, previous/next, shuffle, repeat (off / all / one), volume and a wavy seekbar. All buttons stay visible on every screen size
- **Swipe gestures** on the mini player: left = next, right = previous, down = dismiss
- **Editable queue**: drag to reorder, remove songs, add songs that aren't queued, genre chips (up to 10 including "All") to rebuild the queue, autoplay switch, swipe down to close
- **"Play next"** and **"Add to queue"** from every song's menu (play next on the current song replays it once)
- **Media keys / Bluetooth / lock-screen controls** via the Media Session API
- **Tab title** follows the current song (▶ while playing)

### Discovery
- **Smart search** by song, artist or genre, with recent searches shown in a glass dropdown
- **Genre chips** generated automatically from song tags, capped to keep the row tidy
- **Drag to scroll** the genre chip rows (header and queue) with the mouse; touch screens just swipe
- **Tapping a genre chip** filters the songs and scrolls back to the top
- **Click a tag, title or artist** on any card to search for it
- **Listening-based ranking**: cards and genre chips reorder by what you listen to, blended with overall popularity for new users. The newest songs get a temporary head start that fades as you listen to them.
- **Long names scroll** (marquee) when they don't fit on a card or in the mini player

### Library
- **Playlists**: create, rename, delete, sort, add/remove songs, play or shuffle (playlists also appear as chips)
- **History** of what you played
- **Accounts** (Google or email/password) sync playlists, history, searches and listening data across devices
- **Guest mode**: no account needed to listen

### Sharing
- **Share any song** with a link; WhatsApp and other apps show the song's album art and title
- Shared links start playing automatically (phones may need one tap because of browser autoplay rules)

### Design
- **Material 3 Expressive** look: dynamic colour built from the current song, shape-morphing buttons and chips, springy motion, thick sliders with a vertical handle
- **Translucent glass layer**: the header, mini player, queue, menus, dialogs, search dropdown, toasts and landing card are frosted glass (blur + colour boost) that still follows the song's colours. Main actions stay solid so they remain clear.
- **Floating header**: a frosted pill that floats above the page like the mini player, with round transparent icon buttons. It collapses to a compact bar when you scroll down. Clicking its empty area, the logo or the name bounces it and takes you home (search cleared, category "All", scrolled to the top)
- **Wavy seekbar**: waves while playing, flattens when paused
- **Wavy frame** around the playing music card and the landing card
- **Click bounce** on buttons, chips, cards, the header and the mini player, and a soft **cursor glow** on buttons, tags and headings
- **Mini pop-ups** in the corner (YouTube subscribe, sign-in reminder, song suggestions) that auto-close and never cover the mini player
- **About dialog** with features and social links
- Fully responsive (phones, tablets, desktop)
- Accessibility: respects `prefers-reduced-motion` and `prefers-reduced-transparency` (panels turn solid), keyboard focus styles and ARIA labels

---

## 🎨 Customising the glass look

The translucent layer is controlled by a few variables at the top of `translucent.js`:

| Variable | What it does |
|---|---|
| `--t-blur` | Blur behind big panels (default `24px`) |
| `--t-sat` | Colour boost behind the blur (default `1.5`) |
| `--t-surface` | Opacity of text-heavy panels: queue, mini player, header, menus, dialogs (default `76%`) |
| `--t-panel-lo` | Opacity of small floating labels: toast, tooltips (default `68%`) |
| `--t-chip` / `--t-chip-hi` | Opacity of chips, buttons and fields, normal and hover (default `62%` / `78%`) |

Raise a percentage for a more readable, less glassy panel; lower it for more see-through. These variables also drive the fallbacks for browsers without `backdrop-filter`.

Layout spacing is plain CSS rather than variables:
- The floating header's distance from the screen edges (`top` and `width`) is in the "floating header" block at the end of `translucent.js`.
- The gap between song cards is the `gap` in `.cards-wrapper` in `index.html`.

---

## ⌨️ Keyboard shortcuts (desktop)

| Key | Action |
|---|---|
| `Space` / `K` | Play / pause |
| `J` / `L` | Back / forward 10 s |
| `←` / `→` | Back / forward 5 s |
| `↑` / `↓` | Volume +5% / -5% |
| `M` | Mute / unmute |
| `0`-`9` | Jump to 0%-90% of the song |
| `Home` / `End` | Start / end of the song |
| `Shift + N` / `Shift + P` | Next / previous song |
| `Esc` | Close queue, menu or dialog |

Shortcuts are ignored while you type in a text field or have a dialog open.

---

## 🧱 Tech stack

- Plain **HTML, CSS and JavaScript**. No framework and no build step.
- **Firebase Authentication** (Google and email/password)
- **Cloud Firestore** for synced user data and song popularity
- **Firebase Hosting**
- Web APIs: `Audio`, Media Session, Pointer Events, Web Animations, Canvas, `backdrop-filter`, CSS `color-mix()` and `@property`, Share, File System Access (share-page generator only)

---

## 📁 Project structure

```
├── index.html            # App: markup, styles, player, queue, playlists, auth
├── landing.js            # Landing screen (sign in / listen as guest)
├── m3-expressive.js      # Material 3 theme: dynamic colour, shapes, wavy seekbar and wavy frames
├── translucent.js        # Glass layer on top of the M3 theme (blur, tints, floating header, mini player buttons)
├── open-shared-song.js   # Opens and plays ?song=... links
├── share-pages.js        # Dev tool: generates /s/<song>.html preview pages
├── s/                    # Generated share pages (one per song)
├── logo.png, logo_tab.png
├── *.jpg                 # Album art
└── *.mp3                 # Audio files
```

Script order matters: `landing.js`, then `m3-expressive.js`, then `translucent.js`. Later files override earlier ones, so the glass layer only changes fills, borders, blur and the header, while the M3 file keeps the shapes and colours.

---

## 🚀 Run locally

```bash
git clone https://github.com/mananvernekar07/MusicVerse.git
cd MusicVerse

# any static server works, for example:
npx firebase-tools serve
# or
npx serve .
```

Open the printed address (usually `http://localhost:5000`). Opening `index.html` directly from disk will not work well, because audio, Firebase and module scripts need `http(s)`.

After editing a `.js` file, hard-refresh (`Ctrl+Shift+R`) so the browser doesn't use a cached copy.

---

## 🎵 Adding a song

1. Put the audio file and album art next to `index.html`.
2. Add an entry at the **top** of the `SONGS` array in `index.html`:

```js
{
    title: "Song Name 16D🎧",
    artist: "Artist",
    image: "songname16d.jpg",
    audio: "songname16d.mp3",
    tags: ["16D", "Indie Pop"],          // every tag becomes a genre chip
    colors: ["#d06105", "#6f2f07"],      // player and tag colours
    cardColors: ["#362305", "#471f03"]   // optional card background
},
```

3. Regenerate the share pages (see below) and deploy.

Tips:
- Keep each song's `audio` file name unique. It is the song's ID in playlists, history and share links.
- Use a **square** album image, ideally under about 300 KB, so link previews load reliably.
- If you replace an existing image or mp3, give it a new file name (see Caching below).

---

## 🔗 Share previews (album art in WhatsApp)

Messaging apps don't run JavaScript, so each song needs its own small static page with its own preview tags.

1. Run the site locally and open it with `?makeshare`, for example `http://localhost:5000/?makeshare`.
2. Click **Make share pages** and choose the project folder (Chrome or Edge on a computer). This writes `s/<song>.html` for every song.
3. Deploy.

Share links then look like `https://musicverse0007.web.app/s/tukehdetoh16d.html`. They show the album art and redirect to `/?song=tukehdetoh16d.mp3`. Repeat these steps whenever you add a song. WhatsApp caches previews, so test with a song you haven't shared before.

---

## ☁️ Firebase setup

1. Create a project at [console.firebase.google.com](https://console.firebase.google.com) and add a **Web app**.
2. Paste its config into `FIREBASE_CONFIG` at the bottom of `index.html`.
3. **Authentication → Sign-in method**: enable **Google** and **Email/Password**.
4. **Authentication → Settings → Authorized domains**: add your hosting domain.
5. Create a **Firestore** database and set rules so each user can only access their own data. Song popularity is public to read and signed-in users may add to it, for example:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
    match /popularity/{doc} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

6. Deploy:

```bash
firebase deploy
```

### Caching

Audio and images are the heaviest files, so `firebase.json` can ask browsers to keep them for 30 days:

```json
"headers": [
  {
    "source": "**/*.@(mp3|jpg|jpeg|png|webp|svg)",
    "headers": [{ "key": "Cache-Control", "value": "public, max-age=2592000" }]
  }
]
```

Because of this, a replaced file keeps showing the old version for returning visitors. Rename the file (and update `SONGS`) when you change it.

---

## 💾 Data and privacy

- Guests: playlists, history, searches and listening time are stored in this browser's `localStorage`.
- Signed-in users: the same data is saved to their own Firestore document and synced across devices. Signing out clears it from the browser.
- Overall popularity only stores total listening seconds per song. No personal data is attached to it.

---

## 🔗 Links

- 📺 [YouTube](https://www.youtube.com/@intothemusicverse)
- 📸 [Instagram](https://www.instagram.com/intothemusicverse/) (song suggestions: DM us)
- 💻 [GitHub](https://github.com/mananvernekar07)
- 💼 [LinkedIn](https://www.linkedin.com/in/manan-vernekar-34a2b5243/)

---

Made by **Manan** 🎶