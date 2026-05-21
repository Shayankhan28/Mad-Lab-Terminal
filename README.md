<div align="center">

# 📚 Focus

**A full-featured student productivity app built with React Native & Expo**

[![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev/)
[![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

_Your Smart Study Partner — study smarter, anywhere._

</div>

---

## 📱 Overview

Focus is a cross-platform mobile productivity app designed for students. It provides a unified workspace for notes management, weather updates, movie exploration, and profile customization — all backed by Firebase Authentication and Realtime Database for secure, per-user live data sync.

---

## ✨ Features

- 🔐 **Authentication** — Signup & Login via Firebase Auth with full validation and error handling
- 🏠 **Home Dashboard** — Personalized greeting, real-time notes count, recent notes, and daily motivation quote
- 📝 **Notes Manager** — Create, search, and delete notes with tags; real-time sync via Firebase Realtime Database
- 🌤️ **Weather Explorer** — Live weather data for any city (temperature, humidity, wind speed, feels-like)
- 🎬 **Movies Explorer** — Search movies/shows via TMDB API with poster cards and full detail screen
- 👤 **Profile** — Avatar selector, update name, favorite subject, dark mode toggle, push notifications toggle
- 🌊 **Splash Screen** — Auto auth-state redirect after animated splash

---

## 🗂️ Project Structure

```
StudentApp/
├── app/
│   ├── (auth)/                  # Auth screens (file-based routing)
│   │   ├── login.js
│   │   ├── signup.js
│   │   └── _layout.js
│   ├── (tabs)/                  # Bottom tab screens
│   │   ├── explore/
│   │   │   ├── index.js         # Explore hub
│   │   │   ├── weather.js       # Weather screen
│   │   │   ├── movies.js        # Movies listing
│   │   │   ├── details.js       # Movie detail screen
│   │   │   └── _layout.js
│   │   ├── home.js
│   │   ├── notes.js
│   │   ├── profile.js
│   │   └── _layout.js
│   ├── index.js                 # Splash screen & auth redirect
│   └── _layout.js               # Root Stack layout
├── components/
│   ├── CustomInput.js           # Reusable icon + text input
│   └── GradientButton.js        # Reusable styled button
├── config/
│   └── firebase.js              # Firebase initialization
├── constants/
│   └── Theme.js                 # Shared COLORS & SHADOWS
└── assets/
    └── images/                  # All screen screenshots
```

---

## 🛠️ Tech Stack

| Layer          | Technology                   |
| -------------- | ---------------------------- |
| Framework      | React Native (Expo)          |
| Routing        | Expo Router v2 (file-based)  |
| Backend / Auth | Firebase Authentication      |
| Database       | Firebase Realtime Database   |
| Local Storage  | AsyncStorage                 |
| APIs           | OpenWeatherMap + TMDB        |
| Icons          | Expo Vector Icons (Ionicons) |
| Language       | JavaScript (ES6+)            |

---

## 🔥 Firebase Architecture

### Database Schema

```json
{
  "users": {
    "{userId}": {
      "fullName": "Shayan Khan",
      "email": "mshayankhan258@gmail.com"
    }
  },
  "notes": {
    "{userId}": {
      "{noteId}": {
        "title": "DSA",
        "description": "Complete BST and list",
        "tag": "C++",
        "timestamp": 1779386070946
      }
    }
  }
}
```

> Every read/write is scoped to `notes/{auth.currentUser.uid}/` — users can never access each other's data.

---

## 🚀 Getting Started

### Prerequisites

- Node.js `>= 18`
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Expo Go app on your phone OR an Android/iOS emulator

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/your-username/StudentApp.git
   cd StudentApp
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure Firebase**

   Create your Firebase project at [console.firebase.google.com](https://console.firebase.google.com), then update `config/firebase.js`:

   ```js
   const firebaseConfig = {
     apiKey: "YOUR_API_KEY",
     authDomain: "YOUR_AUTH_DOMAIN",
     databaseURL: "YOUR_DATABASE_URL",
     projectId: "YOUR_PROJECT_ID",
     storageBucket: "YOUR_STORAGE_BUCKET",
     messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
     appId: "YOUR_APP_ID",
   };
   ```

   > ⚠️ **Never commit your real Firebase credentials to a public repo.** Use environment variables or a `.env` file.

4. **Start the development server**

   ```bash
   npx expo start
   ```

5. **Run on device**
   - Scan the QR code with **Expo Go** (Android/iOS)
   - Or press `a` for Android emulator, `i` for iOS simulator

---

## 🔒 Environment Variables

Store API keys in a `.env` file:

```
EXPO_PUBLIC_FIREBASE_API_KEY=your_api_key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
EXPO_PUBLIC_OPENWEATHER_KEY=your_openweather_key
EXPO_PUBLIC_TMDB_KEY=your_tmdb_key
```

Add `.env` to your `.gitignore`:

```
.env
```

---

## 📸 App Screenshots

<div align="center">

|                       Splash Screen                        |                    Login Screen                     |                    Signup Screen                    |
| :--------------------------------------------------------: | :-------------------------------------------------: | :-------------------------------------------------: |
| <img src="./assets/images/splashscreen.jpeg" width="220"/> | <img src="./assets/images/login.jpeg" width="220"/> | <img src="./assets/images/sigup.jpeg" width="220"/> |

|                    Home Screen                     |                    Notes Screen                     |                       Add Notes                        |
| :------------------------------------------------: | :-------------------------------------------------: | :----------------------------------------------------: |
| <img src="./assets/images/home.jpeg" width="220"/> | <img src="./assets/images/notes.jpeg" width="220"/> | <img src="./assets/images/addnotes.jpeg" width="220"/> |

|                       Search Notes                        |                       Explore Page                        |                    Weather Screen                     |
| :-------------------------------------------------------: | :-------------------------------------------------------: | :---------------------------------------------------: |
| <img src="./assets/images/searchnotes.jpeg" width="220"/> | <img src="./assets/images/explorepage.jpeg" width="220"/> | <img src="./assets/images/weather.jpeg" width="220"/> |

|                      Movies API                       |                       Searching Movie                        |                        Movie Details                        |
| :---------------------------------------------------: | :----------------------------------------------------------: | :---------------------------------------------------------: |
| <img src="./assets/images/moveapi.jpeg" width="220"/> | <img src="./assets/images/searching_move.jpeg" width="220"/> | <img src="./assets/images/moviesdetails.jpeg" width="220"/> |

|                    Profile Screen                     |                    Profile Screen 2                    |
| :---------------------------------------------------: | :----------------------------------------------------: |
| <img src="./assets/images/profile.jpeg" width="220"/> | <img src="./assets/images/profile2.jpeg" width="220"/> |

</div>

---

## 🎓 Academic Info

| Field            | Detail                                      |
| ---------------- | ------------------------------------------- |
| University       | COMSATS University Islamabad, Attock Campus |
| Department       | Computer Science                            |
| Subject          | Mobile Application Development (MAD LAB)    |
| Program          | BSSE-06                                     |
| Submitted To     | Ms. Marwa Khanum                            |
| Submitted By     | M. Shayan Khan                              |
| Registration No. | FA23-BSE-052                                |

---

## 📄 License

This project was developed as an academic terminal submission. All rights reserved by the author.

---

<div align="center">
Made with ❤️ by <strong>M. Shayan Khan</strong> — FA23-BSE-052
</div>
