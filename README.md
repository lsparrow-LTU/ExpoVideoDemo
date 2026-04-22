# Expo Video Demo

A simple app that demonstrates the use of the [Expo Video](https://docs.expo.dev/versions/latest/sdk/video/) library.

The app presents an interface to select a video from your device's photo gallery (using the [Expo ImagePicker](https://docs.expo.dev/versions/latest/sdk/imagepicker/) library), which is then played using Expo Video's VideoView element.

## Running the app

### Expo Go

1. Clone or download this repository: `git clone https://github.com/lsparrow-LTU/ExpoVideoDemo`
2.  Open a terminal or Command Prompt to the downloaded repository's directory: `cd /path/to/the/downloaded/repository`
3.  Install this app's dependencies by running `npm install`.
    - If you don't have `npm`, download it from [here](https://nodejs.org/en/download).
4.  Start the app with `npx expo start`.

**A note on Expo Go builds**

As of writing, both the iOS App Store and Google Play Store ship a version of Expo Go that uses SDK 54, while this app targets SDK 55, the latest Expo SDK as of writng. This means you'll need to open the app in a development build (see [Expo's documentation](https://docs.expo.dev/guides/local-app-development/)), or install a compatible APK of Expo Go from the [Expo Go GitHub repository](https://github.com/expo/expo-go-releases/releases). In theory, it should be possible to sideload an IPA of Expo Go to an iOS device (using one of [these](https://sideloadly.io/) [tools](https://altstore.io/)), but unless you don't have access to a macOS device, you should stick with development builds instead.

### Development build

1.  Follow steps 1-3 above to download the repository and install the app's dependencies.
2.  Set up your development environment by following the instructions for your operating system and device on [this page](https://docs.expo.dev/get-started/set-up-your-environment/?mode=development-build&buildEnv=local), changing the device to develop on as needed.
    - If you need to install Java on Windows and don't want to use [Chocolatey](https://chocolatey.org/), download and install the [Eclipse Temurin 17 JDK](https://adoptium.net/temurin/releases?version=17&os=any&arch=any), making sure to check "Set or override JAVA_HOME variable" during setup.
    - If you're on Linux and can't get [Watchman](https://facebook.github.io/watchman/) to install, just skip installing it - it is an optional dependency, from what I can tell, however it does supposedly improve performance of the app.
3.  Run either `npx expo run android` or `npx expo run ios` to build and install the app on an Android or iOS device, respectively.

### EAS

Follow [these instructions](https://docs.expo.dev/get-started/set-up-your-environment/?mode=development-build), changing the device to develop on as needed. Note that you will need to make an Expo account to make development builds via EAS.
