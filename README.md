# MusicVerse 🎧 — Music Beyond Dimensions

### Discover music. Experience it differently.

MusicVerse is a music listening web application for exploring **16D audio, 8D audio and remixes**. It combines a music catalogue with search and genre filters, a custom audio player, queue controls, playlists, listening history and a responsive, album-art-inspired interface.

<p align="center">
  <a href="https://musicverse0007.web.app/">
    <img src="https://img.shields.io/badge/Visit%20MusicVerse-Live%20Demo-8B5CF6?style=for-the-badge" alt="Live demo">
  </a>
  <a href="https://github.com/mananvernekar07/MusicVerse">
    <img src="https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github" alt="GitHub repository">
  </a>
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/mananvernekar07/MusicVerse/main/logo.png" width="120" alt="MusicVerse logo">
</p>

---

## ✨ Features

### 🎶 Music discovery
- Browse a collection of 16D, 8D and remix tracks.
- Search by song title, artist or genre.
- Filter songs using category and genre chips.
- Tap a song title, artist or tag to search for it.
- View recent searches and quickly repeat a search.

### 🎧 Audio player
- Play and pause tracks.
- Previous and next track controls.
- Seek through a track and view playback time.
- Adjust volume or mute playback.
- Shuffle the queue.
- Repeat the current track or the complete queue.
- Autoplay similar tracks when the queue ends.
- Floating mini-player with album artwork and track information.
- Media Session support for compatible browser and device media controls.

### 📃 Queue management
- View the current playback queue.
- Add tracks to or remove tracks from the queue.
- Reorder tracks using drag and drop or keyboard controls.
- Add all available tracks to the queue.
- Swipe the mini-player to change tracks or dismiss it.

### 💿 Playlists
- Create custom playlists.
- Add or remove tracks.
- Rename and delete playlists.
- Play a playlist or play it in shuffle mode.
- Sort playlists by recent activity, name or number of songs.
- Sort playlist tracks by added order, title or artist.

### 🕘 Listening history
- Automatically keep a record of played tracks.
- Revisit previously played music.
- Clear listening history when needed.

### ☁️ Accounts and cloud sync
- Sign in with Google.
- Register and sign in using email and password.
- Reset a forgotten password.
- Store playlists, listening history and recent searches in Firebase Firestore.
- Sync saved music data between signed-in sessions.
- Continue using the app locally when cloud sign-in is not configured.

### 🎨 Interface
- Dark, responsive design for desktop and mobile screens.
- Album-art-inspired card colours and player tints.
- Song artwork, artist details and genre tags.
- Animated playback indicators and smooth interface transitions.
- Compact navigation and a floating mini-player.

---

## 🖥️ Live Demo

**[Open MusicVerse](https://musicverse0007.web.app/)**

---

## 🛠️ Built With

| Technology | Usage |
|---|---|
| HTML5 | Application structure and audio elements |
| CSS3 | Responsive layout, themes, animations and visual effects |
| JavaScript (ES6+) | Music catalogue, playback, search and application logic |
| Firebase Authentication | Google and email/password authentication |
| Cloud Firestore | User data storage and synchronisation |
| LocalStorage | Local persistence for playlists, history and searches |
| Firebase Hosting | Deployment and hosting |
| Google Fonts | Open Sans typography |

MusicVerse is a lightweight client-side application. The main interface and application logic are contained in `index.html`; it does not require a frontend framework or a build step.

---

## 🚀 Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/mananvernekar07/MusicVerse.git
```

### 2. Open the project folder

```bash
cd MusicVerse
```

### 3. Launch the application

Open `index.html` in a modern browser.

For a local development server, you can use the **Live Server** extension in Visual Studio Code.

---

## 🔥 Firebase Setup

Firebase is used for account authentication and synchronising a user's playlists, listening history and recent searches.

To configure your own Firebase project:

1. Open the [Firebase Console](https://console.firebase.google.com/).
2. Create a Firebase project and register a Web App.
3. Enable **Google** and **Email/Password** under Authentication sign-in providers.
4. Create a Cloud Firestore database.
5. Update the `FIREBASE_CONFIG` object in the Firebase module at the bottom of `index.html` with your project's web configuration.
6. Add your website's domain to the authorised domains in Firebase Authentication.
7. Configure Firestore Security Rules so each authenticated user can access only their own data.

The application stores each user's cloud data in a document at:

```text
users/
└── USER_UID/
    ├── playlists
    ├── history
    ├── searches
    └── updated
```

**Security note:** Firebase web configuration is used by client-side applications and is not a replacement for access control. Set and test Firestore Security Rules before deploying your own instance.

---

## 🎵 Add Songs to the Catalogue

The song catalogue is defined by the `SONGS` array in `index.html`.

### 1. Add the media files

Place the song's audio file and artwork in the project directory.

### 2. Add a song object

Add an object to the `SONGS` array. For example:

```javascript
{
    title: "Song Name 16D 🎧",
    artist: "Artist Name",
    image: "songname16d.jpg",
    audio: "songname16d.mp3",
    tags: ["16D", "Pop", "Indian Indie"],
    colors: ["#6d4b4b", "#5a3a3a"]
}
```

| Property | Description |
|---|---|
| `title` | Track title displayed in the app |
| `artist` | Artist or artists |
| `image` | Album artwork filename |
| `audio` | Audio file filename |
| `tags` | Audio type and genre labels |
| `colors` | Colours used to theme the track card and player |

Use filenames that match the actual files in the repository. The app derives its category filters from the tags in the song catalogue.

---

## 📁 Project Structure

```text
MusicVerse/
├── index.html                  # Main application, styles and JavaScript
├── logo.png                    # MusicVerse logo
├── logo_tab.png                # Browser favicon
├── firebase.json               # Firebase Hosting configuration
├── .firebaserc                 # Firebase project association
├── .gitignore
├── 404.html                    # Not-found page
├── deploy.bat                  # Windows deployment helper
│
├── *.jpg                       # Song artwork
└── *.mp3                       # Audio files
```

---

## 🚀 Deploy to Firebase Hosting

The project includes a `deploy.bat` helper for Windows. You can also deploy manually with the Firebase CLI.

### 1. Install Firebase CLI

```bash
npm install -g firebase-tools
```

### 2. Sign in

```bash
firebase login
```

### 3. Deploy

Run this command from the project directory:

```bash
firebase deploy
```

Make sure the Firebase CLI is connected to the intended project before deploying.

---

## 🎧 Listening Recommendation

Headphones or earphones are recommended for 8D and 16D tracks, as these audio effects are designed to be experienced through stereo playback.

---

## ⚠️ Copyright & Disclaimer

MusicVerse is an independent music-listening project. Music recordings, remixes, album artwork, logos and other third-party media remain the property of their respective owners unless otherwise stated.

The project does not claim ownership of third-party content. Before adding, hosting or distributing any audio or artwork, make sure you have the necessary rights or permission. Availability of a track in the app does not imply that it is free to redistribute.

---

## 👨‍💻 Developer

**Manan Vernekar**

- GitHub: [@mananvernekar07](https://github.com/mananvernekar07)
- Repository: [MusicVerse](https://github.com/mananvernekar07/MusicVerse)
- Live application: [musicverse0007.web.app](https://musicverse0007.web.app/)

---

<p align="center">
  <strong>🎧 MusicVerse — Feel the music beyond the ordinary.</strong>
</p>
