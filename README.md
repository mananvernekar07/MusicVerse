<div align="center">

<img src="logo.png" alt="MusicVerse logo" width="120">

# MusicVerse

**Immersive 16D and 8D audio and remixes in one place, with smart search, genre filters, playlists and a queue.**

[**Live webapp → musicverse0007.web.app**](https://musicverse0007.web.app)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?logo=firebase&logoColor=black)

</div>

---

## About

**MusicVerse** is a single-page web music player built with plain HTML, CSS and JavaScript, with no frameworks and no build step. It is a home for 16D and 8D audio: browse songs as cards, search and filter by genre, queue tracks, build playlists, and keep everything synced to your account on any device.

The whole interface follows the song that is playing. The page background, the player, the menus and the pop-ups all take their colours from the current album art, and fall back to the logo's slate-blue palette when nothing is playing.

> Put on your headphones, pick a song and press play.

## What are 16D and 8D audio?

8D and 16D are effects added to a normal stereo song so it feels like the sound moves around you, instead of coming from one place.

- **8D audio:** the sound is panned left and right, often with reverb and spatial effects, so voices and instruments seem to circle your head.
- **16D audio:** usually pushes the same idea further, with more layers of movement and depth, so the effect feels wider and more immersive.

These are marketing names. The "D" does not mean real dimensions, and there is no official standard, so the effect differs from track to track.

🎧 **Best with headphones or earphones.** On speakers most of the effect disappears. Keep the volume at a comfortable level.

## Screenshots

| Landing page | Home |
|:---:|:---:|
| ![Landing page](screenshots/landing.png) | ![Home with song cards and genre chips](screenshots/home.png) |

| Genre filter and now playing | Queue |
|:---:|:---:|
| ![Genre filter with the mini player](screenshots/genre-filter.png) | ![Queue panel above the mini player](screenshots/queue.png) |

| Playlists | History |
|:---:|:---:|
| ![Playlists with collage thumbnails](screenshots/playlists.png) | ![Play history](screenshots/history.png) |

## Features

### Browsing and search
- **Landing page** with the logo, a short description, **Sign in** and **Listen as guest**. Returning signed-in users skip it, and signing out brings you back to it.
- **Song cards** in a responsive grid (4 per row on large screens, then 3, 2 and 1) with album art, genre tags, title and artist. Long names scroll sideways in a loop.
- **Genre and playlist chips**: `16D` and `8D` are always pinned first, followed by up to 10 chips ranked by listening activity. Your playlists show up as chips too, and tapping one shows its songs.
- **Smart ordering**: music cards and chips follow what is listened to most. It uses your own listening once you have listened for a while, and the community's total listening time before that (new accounts and guests).
- **Search** across title, artist and genre, with **recent searches** under the search bar.
- **Clickable tags, titles and artists**: click any of them on a card to search for it.
- The top bar collapses as you scroll and comes back when you scroll up.

### Player
- **Mini player** with shuffle, previous, play/pause, next, repeat (off, all, one), a volume pop-up and a seek bar.
- **Next on the last song** restarts it. **Previous** goes back a song, or restarts the current one once it has played for a few seconds.
- **Swipe gestures** on the mini player: left or right for next and previous, down to dismiss.
- **Queue panel** with drag-and-drop reordering, remove, clear, "Add all", and an **Autoplay** switch that keeps similar songs coming when the queue ends. With a genre or playlist chip selected, playing a card queues only that chip's songs, and "Add all" and Autoplay stay inside it too.
- **Album art menu** on every card: *Shuffle play*, *Play next*, *Add to queue*, *Add to playlist*.
- **Media keys and Bluetooth controls** through the Media Session API (play, pause, previous, next and seek, with artwork).
- The **browser tab title** shows the song in the mini player (▶ playing, ⏸ paused).

### Library
- **Playlists**: create, rename, delete, sort (Recent, Name, Most songs), add songs with a built-in search, and play or shuffle a whole playlist. Thumbnails show 1, 2, 3 or a 4-song collage of the album art.
- **History** of played songs (last 500) with timestamps.
- **Accounts** with Google or email and password. Playlists, history, recent searches and listening activity are saved to your account and merged across devices.
- Everything also works as a **guest**; data then stays in the browser's local storage.

### Look and feel
- **Dynamic colours** taken from the album art for the background, mini player, queue, menus, dialogs and toasts.
- Frosted-glass surfaces, a soft glow that follows the cursor, and springy click and hover animations.
- A softly pulsing glow around the landing page logo, which brightens on hover.
- Fully responsive, from large desktops to small phones, including landscape.
- Keyboard accessible, with focus styles, ARIA labels, and support for `prefers-reduced-motion`.

## Tech stack

| Area | What is used |
|---|---|
| Front end | HTML5, CSS3 (custom properties, container queries, `backdrop-filter`), vanilla JavaScript (ES6+) |
| Audio | HTML5 `Audio`, Media Session API |
| Colours | Canvas-based dominant colour extraction from album art |
| Accounts and sync | Firebase Authentication (Google, email/password) and Cloud Firestore (`users/{uid}` and `popularity/songs`) |
| Local data | `localStorage` (`mv.playlists`, `mv.history`, `mv.searches`, `mv.listen`, `mv.subscribed`), kept in the browser for guests and mirrored from your account when signed in |
| Hosting | Firebase Hosting |

## Project structure

```
musicverse/
├── index.html          # the whole app: markup, styles and scripts
├── landing.js          # landing page (Sign in / Listen as guest)
├── logo.png            # landing page logo and link preview image
├── logo_tab.png        # header logo and browser tab icon (transparent)
├── screenshots/        # images used in this README
├── *.jpg               # album art, one per song
└── *.mp3               # audio, one per song
```

## Getting started

No installation or build step is needed. Because the app loads audio, images and Firebase over the network, serve the folder over HTTP instead of opening `index.html` directly:

```bash
git clone https://github.com/mananvernekar07/musicverse.git
cd musicverse

# any static server works, for example:
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

> Opening the file straight from disk (`file://`) still plays music, but the browser blocks reading the album art, so the colours fall back to each song's `colors` values, and sign-in will not work.

## Adding songs

Songs live in the `SONGS` array near the top of the script in `index.html`. Copy a block, paste it at the top of the list, and change the values:

```js
{
    title: "Song Title 16D🎧",
    artist: "Artist Name",
    image: "song-title.jpg",           // album art
    audio: "song-title.mp3",           // audio file
    tags: ["16D", "Pop", "Synth-Pop"], // every tag becomes a searchable genre
    colors: ["#a97b65", "#624439"],    // tag and fallback colours [start, end]
    cardColors: ["#3a2b22", "#34261b"] // card background (optional)
}
```

Then put the image and audio files next to `index.html`. Genre chips, search and the queue update automatically.

### Settings

| Setting | What it does |
|---|---|
| `NEWEST_AT_TOP` | `true` if you add new songs at the top of the list (used to order genres by newest). |
| `PINNED_TAGS` | Genres that always come first after "All". Default: `["16D", "8D"]`. |
| `MAX_CATEGORIES` | How many chips (genres and playlists) to show after "All". |
| `MAX_PLAYLIST_CHIPS` | The most playlist chips shown at once. |
| `PLAYLIST_BONUS` | A small head start so playlists appear before there is any listening activity. |
| `BLEND_FULL_SECONDS` | How many seconds of your own listening before the ranking is fully yours. |
| `NUDGES` | The small subscribe and sign-in reminders. Set `enabled: false` to turn one off. The subscribe pop-up never returns once someone taps **Subscribe** or **Already subscribed**, and that choice is saved to their account when signed in. |
| `ABOUT` | Text and links shown in the About dialog (YouTube, Instagram, GitHub, LinkedIn). |
| `LOGO_BG` / `LOGO_TINT` | Colours used when no song is playing. Change them if you change the logo. |

The landing page text, tags and buttons can be edited in the `CONTENT` object at the top of `landing.js`.

## Firebase setup

Accounts and cloud sync use Firebase. To use your own project:

1. Create a project in the [Firebase console](https://console.firebase.google.com) and add a **Web app**.
2. Paste its config into `FIREBASE_CONFIG` in the `<script type="module">` block at the bottom of `index.html`.
3. In **Authentication → Sign-in method**, enable **Google** and **Email/Password**.
4. In **Authentication → Settings → Authorized domains**, add the domain you will host on.
5. Create a **Firestore** database and use rules so each user can only read and write their own data. The `popularity` document holds the total listening time per song (anyone can read it, signed-in users add to it):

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

> Firebase web config values (including the API key) are public identifiers and are meant to be in client code. Access is protected by the security rules and the authorized domains above, not by hiding the key.

If the config is left empty, the site still works normally for guests and the sign-in button explains that accounts are not set up.

## Deployment

The live site runs on Firebase Hosting:

```bash
npm install -g firebase-tools
firebase login
firebase init hosting     # public directory: this folder; single-page app: No
firebase deploy
```

Any static host (GitHub Pages, Netlify, Cloudflare Pages) also works. Just remember to add its domain to the Firebase authorized domains.

## Browser support

Built for current versions of Chrome, Edge, Firefox and Safari, on desktop and mobile. It uses modern CSS (`color-mix`, container queries, `inert`) and the Media Session API; older browsers may fall back to a simpler look.

## Disclaimer

The 16D and 8D tracks and album art shown on the site belong to their respective artists, labels and rights holders. They are used here for demonstration, and no ownership is claimed. If you fork this project, use audio and artwork you have the right to use.

## Author

**Manan Vernekar**

[GitHub](https://github.com/mananvernekar07) · [LinkedIn](https://www.linkedin.com/in/manan-vernekar-34a2b5243/) · [YouTube](https://www.youtube.com/@intothemusicverse) · [Instagram](https://www.instagram.com/intothemusicverse/)

---

<div align="center">

If you like the project, a ⭐ on the repo is always appreciated.

</div>