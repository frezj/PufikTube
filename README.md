<div align="center">
  <img src="assets/images/tv/app_store_icon_topshelf_1x.png" width="100%" alt="Pufik Tube, a fluffy Spitz on a blanket" />
  <h1>Pufik Tube</h1>
  <p>YouTube without ads for Apple TV, with my dog on it.</p>
</div>

This is a fork of [ReactTube](https://github.com/Duell10111/ReactTube). Pufik is my Grossspitz, so
the app got his name and his face. It plays YouTube without ads, skips sponsored parts of videos and
works with your YouTube account.

What is different from ReactTube:

- **Pufik Recommend**, a new tab in the left menu. Only recommended videos, and you can scroll
  it forever. When YouTube has no more recommendations for you, it goes on with videos related to the
  ones already in the list. Watched videos and Shorts are left out.
- **Pufik on the start screen.** He looks around and falls asleep while the app loads.
- **New icons and name** on the Apple TV home screen.

<p align="center">
  <img src="assets/images/pufik/awake.jpg" width="19%" alt="Pufik is awake" />
  <img src="assets/images/pufik/peeking.jpg" width="19%" alt="Pufik is peeking" />
  <img src="assets/images/pufik/happy.jpg" width="19%" alt="Pufik is happy" />
  <img src="assets/images/pufik/curious.jpg" width="19%" alt="Pufik is curious" />
  <img src="assets/images/pufik/sleeping.jpg" width="19%" alt="Pufik is sleeping" />
</p>

## How to install it on an Apple TV

You need:

- an Apple TV with tvOS 16.4 or newer
- a computer in the same network as the Apple TV
- an Apple ID. A free one works. Better make a separate one for this, not your main account

The app is not in the App Store, so it has to be signed with your own Apple ID.
[atvloadly](https://github.com/bitxeno/atvloadly) does this for you.

1. **Install atvloadly.** For Windows take the `.exe` from its
   [releases](https://github.com/bitxeno/atvloadly/releases). For macOS 15 or newer run
   `brew install --cask bitxeno/tap/atvloadly`. For Linux there is a
   [Docker image](https://github.com/bitxeno/atvloadly#docker-linuxopenwrt).
2. **Open atvloadly.** On the same computer it is at `http://127.0.0.1:5533`.
3. **Put the Apple TV in pairing mode.** On the TV open Settings, then Remotes and Devices,
   then Remote App and Devices. Stay on this screen.
4. **Pair it.** The Apple TV shows up in atvloadly. Click it, press **Start Pairing** and type
   the PIN from the TV.
5. **Add your Apple ID** in **Accounts**. Apple sends a code to your phone, enter it there.
6. **Pick the app.** Go back to the home page, click your Apple TV and choose **Source**. Type
   `frezj/PufikTube` and press **Fetch**. The file `pufik-tube-tvos.ipa` gets selected.
7. **Press Install** and wait for "Installation Succeeded!". Pufik Tube is now on the TV.
8. **Sign in to YouTube.** Open the app, choose **Sign in** in the left menu and scan the QR code.
   Pufik Recommend shows up after that.

You can also download the file from the [latest release](https://github.com/frezj/PufikTube/releases/latest)
and choose it under **IPA file**. The app is the same, but atvloadly will not see new versions then.

### Good to know

- With a free Apple ID the signature lasts 7 days. atvloadly renews it at night, between 3 and 6,
  when less than a day is left. The computer has to be on at that time.
- A free Apple ID can keep 3 apps like this active at once.
- Pufik Tube has the same bundle identifier as ReactTube. If you want both on one TV, fill in
  **Custom bundle identifier** before you press Install, for example `com.yourname.pufiktube`.
- For new versions press **Check for updates** in atvloadly, or turn on **Install updates
  automatically** when you install.

### If something goes wrong

- **atvloadly does not see the Apple TV.** Turn off the VPN, restart the Apple TV and open the
  pairing screen again. Both devices must be in the same network, and the firewall must let
  atvloadly through.
- **Apple ID login fails.** Apple sometimes blocks these logins. Try later or use another Apple ID.
- **It stopped working after a tvOS update.** Pair the Apple TV again.

## Credits

The app itself is made by [Duell10111](https://github.com/Duell10111) and the ReactTube
contributors. I only changed the things above, in December 2026, on top of ReactTube 0.6.0. The
license is the same, [GPL-3.0](LICENSE).

<details>
<summary><b>Инструкция на русском</b></summary>

## Что это

Pufik Tube показывает YouTube без рекламы на Apple TV. Сделан из
[ReactTube](https://github.com/Duell10111/ReactTube). Я поменял имя и иконки, на загрузке теперь мой
шпиц Пуфик. И добавил в меню вкладку Pufik Recommend. Там только рекомендации, и листать их можно
бесконечно.

## Как поставить на Apple TV

Понадобится:

- Apple TV с tvOS 16.4 или новее
- компьютер в одной сети с Apple TV
- Apple ID. Подойдёт бесплатный. Лучше завести отдельный, а не брать основной

В App Store приложения нет, поэтому его надо подписать своим Apple ID. Это делает
[atvloadly](https://github.com/bitxeno/atvloadly).

1. **Поставьте atvloadly.** Для Windows скачайте `.exe` из
   [релизов](https://github.com/bitxeno/atvloadly/releases). Для macOS 15 и новее выполните
   `brew install --cask bitxeno/tap/atvloadly`. Для Linux есть
   [образ Docker](https://github.com/bitxeno/atvloadly#docker-linuxopenwrt).
2. **Откройте atvloadly.** На том же компьютере это `http://127.0.0.1:5533`.
3. **Включите на Apple TV режим сопряжения.** Настройки, потом «Пульты и устройства», потом
   «Приложение Remote и устройства». Не закрывайте этот экран.
4. **Свяжите их.** Apple TV появится в atvloadly. Нажмите на неё, потом **Начать сопряжение**, и
   введите PIN с телевизора.
5. **Добавьте Apple ID** в разделе **Аккаунты**. Apple пришлёт код на телефон, введите его там же.
6. **Выберите приложение.** Вернитесь на главную, нажмите на свою Apple TV и выберите **Источник**.
   Впишите `frezj/PufikTube` и нажмите **Загрузить**. Файл `pufik-tube-tvos.ipa` выберется сам.
7. **Нажмите «Установить»** и дождитесь строки «Installation Succeeded!».
8. **Войдите в YouTube.** Откройте приложение, в меню слева выберите **Sign in** и отсканируйте
   QR-код. После входа появится Pufik Recommend.

Можно и скачать файл из [последнего релиза](https://github.com/frezj/PufikTube/releases/latest) и
выбрать его в **Файл IPA**. Приложение то же, но новых версий atvloadly тогда не увидит.

## Что стоит знать

- С бесплатным Apple ID подпись живёт 7 дней. atvloadly продлевает её ночью, с 3 до 6, когда
  остаётся меньше дня. Компьютер в это время должен быть включён.
- На бесплатном Apple ID одновременно работают 3 таких приложения.
- Идентификатор у Pufik Tube такой же, как у ReactTube. Если нужны оба, до установки заполните
  **Свой идентификатор пакета**, например `com.yourname.pufiktube`.
- За новыми версиями нажимайте **Проверить обновления** в atvloadly или включите при установке
  **Устанавливать обновления автоматически**.

## Если не получается

- **atvloadly не видит Apple TV.** Выключите VPN, перезапустите Apple TV и снова откройте экран
  сопряжения. Устройства должны быть в одной сети, и файрвол должен пропускать atvloadly.
- **Не пускает в Apple ID.** Apple иногда блокирует такие входы. Попробуйте позже или с другим
  Apple ID.
- **Сломалось после обновления tvOS.** Свяжите Apple TV заново.

</details>

<details>
<summary><b>Build it yourself</b></summary>

Fork the repository and run the workflow "Pufik Tube for Apple TV" in the Actions tab. Put a tag like
`pufik-v2` in the first field and the file goes to a release with this tag. If the usual Macs are
busy, choose `macos-26-intel`. It is slower, my build took 55 minutes.

The result is an unsigned `pufik-tube-tvos.ipa`.

</details>

<details>
<summary><b>Original ReactTube README</b></summary>

<div align="center">
  <img src="assets/icon-512-maskable.png" width="120" alt="ReactTube icon" />
  <h1>ReactTube</h1>
  <p>An ad-free YouTube client for Apple TV, Android TV, phones, tablets, and Apple Watch.</p>

<a href="https://github.com/Duell10111/ReactTube/actions/workflows/ci.yml"><img src="https://github.com/Duell10111/ReactTube/actions/workflows/ci.yml/badge.svg" alt="CI status" /></a>
<a href="https://github.com/Duell10111/ReactTube/releases/latest"><img src="https://img.shields.io/github/v/release/Duell10111/ReactTube" alt="Latest release" /></a>
<a href="https://github.com/Duell10111/ReactTube/releases"><img src="https://img.shields.io/github/downloads/Duell10111/ReactTube/total" alt="Total downloads" /></a>
<a href="LICENSE"><img src="https://img.shields.io/github/license/Duell10111/ReactTube" alt="License" /></a>
<img src="https://img.shields.io/badge/Expo_SDK-58-000020?logo=expo" alt="Expo SDK 58" />
<img src="https://img.shields.io/badge/platforms-iOS%20%7C%20tvOS%20%7C%20Android%20%7C%20watchOS-lightgrey" alt="Platforms: iOS, tvOS, Android, watchOS" />

</div>

---

ReactTube is built with Expo and React Native ([react-native-tvos](https://github.com/react-native-tvos/react-native-tvos)).
Its goal is a YouTube experience without ads that still offers the features of a full YouTube
client. An experimental native Apple Watch companion is also included.

> [!NOTE]
> ReactTube is still in development; contributions are welcome!

## Contents

- [Screenshots](#screenshots)
- [Installation](#installation)
- [Features](#features)
- [Building from source](#building-from-source)
- [Contributing](#contributing)
- [Troubleshooting](#troubleshooting)
- [Disclaimer](#disclaimer)

## Screenshots

### Apple TV

<p align="center">
  <img src="docs/images/tv-home.jpg" width="49%" alt="Apple TV home feed with a focused video card" />
  <img src="docs/images/tv-player.jpg" width="49%" alt="Apple TV player overlay with chapters" />
</p>

### iPhone and Apple Watch

<p align="center">
  <img src="docs/images/phone-home.jpg" width="19%" alt="iPhone home feed" />
  <img src="docs/images/phone-video.jpg" width="19%" alt="iPhone video player with channel and actions" />
  <img src="docs/images/phone-miniplayer.jpg" width="19%" alt="iPhone video mini player above the home feed" />
  <img src="docs/images/phone-music-home.jpg" width="19%" alt="iPhone YouTube Music home" />
  <img src="docs/images/watch-playlists.jpg" width="19%" alt="Apple Watch playlists" />
</p>

## Installation

Download the files from the [latest release](https://github.com/Duell10111/ReactTube/releases/latest):

| Platform        | File                         | Notes                                                                                             |
| --------------- | ---------------------------- | ------------------------------------------------------------------------------------------------- |
| Android phone   | `reacttube-android.apk`      | Install directly on the device; attached to releases after v0.5.0                                 |
| iPhone and iPad | `reacttube-ios-no-siri.ipa`  | Unsigned; see the draft [sideloading guide](docs/IOS_SIDELOADING.md) for signing and installation |
| Apple TV        | `reacttube-tvos-no-siri.ipa` | Unsigned; needs signing before installation on a physical Apple TV                                |
| Android TV      | `reacttube-android-tv.apk`   | Experimental; sideload with `adb install`; attached to releases after v0.5.0                      |
| Apple Watch     | —                            | No prebuilt files yet; [build from source](#building-from-source)                                 |

## Features

✅ supported · ⚠️ experimental or limited · ⏳ partial

### Playback

| Feature                  | Status                                                                                    |
| ------------------------ | ----------------------------------------------------------------------------------------- |
| Video playback           | ✅ Progressive, YouTube HLS, and generated HLS modes are available                        |
| High-resolution playback | ⚠️ Generated HLS can offer up to 4K with AV1 enabled, depending on source and hardware    |
| VLC player               | ⚠️ Selectable in Settings; plays VP9/AV1 streams the native player cannot decode          |
| Subtitles                | ✅ Auto-translated subtitles can be rate-limited by YouTube                               |
| Chapter information      | ✅ When chapters are provided for a video                                                 |
| SponsorBlock             | ✅ Sponsored segments are skipped automatically                                           |
| Shorts                   | ✅ Vertical paging on phones and tablets                                                  |
| Mini player              | ✅ Video and music mini players on phones and tablets                                     |
| Offline downloads        | ⚠️ Audio downloads on phones; iPhone can transfer them to Apple Watch. No video files yet |

### Account and library

| Feature                                          | Status                                                      |
| ------------------------------------------------ | ----------------------------------------------------------- |
| Basic UI (including channel and playlist views)  | ✅                                                          |
| YouTube login via QR code                        | ⚠️ Available; account features require a successful sign-in |
| History and subscriptions                        | ✅                                                          |
| Social interactions (likes, subscriptions, etc.) | ⏳ Partial support                                          |
| Local database storage without login             | ✅                                                          |

### YouTube Music

| Feature               | Status                                                                     |
| --------------------- | -------------------------------------------------------------------------- |
| YouTube Music support | ✅ Includes synced lyrics and a music video mode in the phone music player |

### Platforms

| Feature                        | Status                                                                                    |
| ------------------------------ | ----------------------------------------------------------------------------------------- |
| Phone and tablet support       | ✅ iPhone, iPad, and Android                                                              |
| Apple TV support               | ✅                                                                                        |
| Android TV support             | ⚠️ Experimental; device testing is still needed                                           |
| Apple Watch companion (alpha)  | ⚠️ Native watch app with music playback and downloads                                     |
| Siri media search and playback | ⚠️ iPhone and iPad only; requires the optional Siri build and a paid Apple developer team |

The app UI can be switched between English and German in Settings. This is separate from the
YouTube content language setting.

ReactTube accesses the YouTube API through
[`@duell10111/youtubei.js`](https://www.npmjs.com/package/@duell10111/youtubei.js), a fork of the
[YouTube.js](https://github.com/LuanRT/YouTube.js) library.

## Building from source

Install dependencies with npm and `npm install --legacy-peer-deps` before running Expo.

### iPhone and iPad

Choose a build **without Siri** (`enabled: false`) for a free Personal Team, or **with Siri**
(`enabled: true`) for a paid team with Siri and App Groups provisioning. See the
[iOS build and signing guide](docs/IOS_LOCAL_BUILD.md) for the local steps, account limits and
unsigned GitHub Actions artifacts. Changing the variant requires a clean iOS prebuild.

For physical Apple devices, configure development signing in Xcode.

### Apple TV

See the [tvOS build guide](LOCALBUILD.md). It covers the TV-specific `app.json` settings and iOS
prebuild step.

### Android

Run `npx expo prebuild -p android --clean` and then `./gradlew assembleRelease` in `android/`. For
Android TV, set `EXPO_TV=1` for both the prebuild and Metro (or set `isTV: true` in `app.json`) so
the TV screens are bundled.

### Further reading

- [Running on device - Expo](https://docs.expo.dev/build/internal-distribution/)
- [Running on TV - Expo](https://docs.expo.dev/guides/building-for-tv/#build-for-apple-tv)
- [react-native-tvos: React Native with additions for Apple TV and Android TV](https://github.com/react-native-tvos/react-native-tvos)

## Contributing

Contributions are welcome! Project conventions (structure, localization, platform boundaries and
quality gates) are described in [`AGENTS.md`](AGENTS.md). Run these checks before opening a pull
request:

```bash
npm test
npm run lint
npm run typecheck
npm run typecheck:platforms
```

End-to-end flows for phones live in [`maestro/`](maestro/). To develop against a local checkout of
youtubei.js, see [youtubei.js local development](docs/YOUTUBEI_JS_LOCAL_DEVELOPMENT.md).

## Troubleshooting

<details>
<summary><b>App stuck in splash screen (logo screen)</b></summary>

Yarn v1 can cause issues with the node dependencies, so the app never starts. Using npm instead
can solve this issue. If you previously used Yarn v1, delete `node_modules` and run a fresh npm
installation.

Related issue: [#49](https://github.com/Duell10111/ReactTube/issues/49)

</details>

## Disclaimer

> [!WARNING]
> The ReactTube project and its contents are not affiliated with, funded, authorized, endorsed by,
> or in any way associated with YouTube, Google LLC or any of its affiliates and subsidiaries. The
> official YouTube website can be found at [www.youtube.com](https://www.youtube.com/).
>
> Any trademark, service mark, trade name, or other intellectual property rights used in the
> ReactTube project are owned by the respective owners.

</details>
