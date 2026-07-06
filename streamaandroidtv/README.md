# Streama Android TV

React Native app for Android TV, mirroring the Streama web app.

## Setup

```bash
npm install
```

## Run on Android TV emulator / device

```bash
npx react-native run-android
```

> Make sure you have an Android TV emulator running in Android Studio, or an Android TV device connected via ADB.

## Build release APK

```bash
cd android
./gradlew assembleRelease
```

APK will be at `android/app/build/outputs/apk/release/app-release.apk`

## Screens

- **Home** — grid of live football matches
- **Streams** — list of available streams for a match
- **Player** — fullscreen WebView player

## TV Navigation

All cards are D-pad focusable via `hasTVPreferredFocus` and `TouchableHighlight`.
Use the remote's D-pad to navigate and select button to open.
