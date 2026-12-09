<div align="center">

<img src="logo.png" alt="MusicVerse logo" width="140">

# MusicVerse

**Immersive 16D and 8D audio and remixes in one place.**
Now in **v1.3.0** with a full **Material 3 Expressive** look: colours that adapt to the song you're playing, shape-morphing buttons, a wavy seekbar, YouTube-style keyboard shortcuts and album-art previews when you share a song link.

[![Live](https://img.shields.io/badge/Live-musicverse0007.web.app-305671?style=for-the-badge)](https://musicverse0007.web.app/)
[![Release](https://img.shields.io/github/v/release/mananvernekar07/MusicVerse?style=for-the-badge)](https://github.com/mananvernekar07/MusicVerse/releases)

*Put on your headphones, pick a song and press play.*

</div>

---

## 📸 Screenshots

<div align="center">

| Home | Now playing |
|:---:|:---:|
| <img src="screenshots/home.png" alt="Home with song cards and genre chips" width="420"> | <img src="screenshots/mini-player.png" alt="Mini player with wavy seekbar" width="420"> |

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
- **Floating mini player** with play/pause, previous/next, shuffle, repeat (off / all / one), volume and a wavy seekbar
- **Swipe gestures** on the mini player: left = next, right = previous, down = dismiss
- **Editable queue**: drag to reorder, remove songs, add songs that aren't queued, autoplay switch, swipe down to close
- **"Play next"** and **"Add to queue"** from every song's menu (play next on the current song replays it once)
- **Media keys / Bluetooth / lock-screen controls** via the Media Session API

### Discovery
- **Smart search** by song, artist or genre, with recent searches
- **Genre chips** generated automatically from song tags (16D and 8D pinned first)
- **Click a tag, title or artist** on any card to search for it
- **Listening-based ranking**: cards and genre chips reorder by what you listen to, blended with overall popularity for new users

### Library
- **Playlists**: create, rename, delete, sort, add/remove songs, play or shuffle (playlists also appear as chips)
- **History** of what you played
- **Accounts** (Google or email/password) sync playlists, history, searches and listening data across devices
- **Guest mode**: no account needed to listen

### Sharing
- **Share any song** with a link; WhatsApp and other apps show the song's album art and title
- Shared links start playing automatically (phones may need one tap because of browser autoplay rules)

### Design
- **Material 3 Expressive** look: dynamic colour built from the current song, shape-morphing buttons and chips, springy motion
- Fully responsive (phones, tablets, desktop)
- Respects `prefers-reduced-motion`, with keyboard focus styles and ARIA labels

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
- Web APIs: Web Audio / `Audio`, Media Session, Pointer Events, Web Animations, Share, File System Access (share-page generator only)

---

## 📁 Project structure

```
├── index.html            # App: markup, styles, player, queue, playlists, auth
├── landing.js            # Landing screen (sign in / listen as guest)
├── m3-expressive.js      # Material 3 theme layer and wavy seekbar
├── open-shared-song.js   # Opens and plays ?song=... links
├── share-pages.js        # Dev tool: generates /s/<song>.html preview pages
├── s/                    # Generated share pages (one per song)
├── logo.png, logo_tab.png
├── *.jpg                 # Album art
└── *.mp3                 # Audio files
```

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