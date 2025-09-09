# eSampler
1. npm install -g cordova
2. cordova platform add android@11.0.0
3. cordova plugin add cordova-plugin-dialogs
4. cordova plugin add cordova-plugin-vibration
5. cordova plugin add cordova-plugin-device
6. cordova plugin add cordova-plugin-local-notification-12
7. cordova plugin add cordova-android-support-gradle-release
8. cordova plugin add cordova-plugin-wkwebview-file-xhr
9. cordova plugin add cordova-plugin-geolocation


- cordova plugin list

- cordova build

### Requirements
- Requirements check results for android:
- Java JDK: installed 19.0.1
- Android SDK: installed true
- Android target: installed android-32,android-30
- Gradle: installed gradle-7.4.2\bin\gradle.BAT

NB. To develop with this beast of the devil you need to install Android Studio to test the build, but to create the build you need to download the Gradle binaries and the Android Command Line tools and set them into the path