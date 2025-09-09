# eSampler iOS
1. npm install -g cordova
2. cordova platform add ios
3. cordova plugin add cordova-plugin-dialogs
4. cordova plugin add cordova-plugin-vibration
5. cordova plugin add cordova-plugin-device
6. cordova plugin add cordova-plugin-local-notification 
7. npm install @awesome-cordova-plugins/local-notifications
8. cordova plugin add cordova-plugin-wkwebview-file-xhr
9. cordova plugin add cordova-plugin-geolocation

To add the support to geolocation on iOS you need to add the following line in config.xml right before the </widget> line.
The file is placed at the same level of this README.md:

    <edit-config target="NSLocationWhenInUseUsageDescription" file="*-Info.plist" mode="merge">
        <string>need location access to find things nearby</string>
    </edit-config>
    <edit-config target="NSLocationAlwaysAndWhenInUseUsageDescription" file="*-Info.plist" mode="merge">
        <string>need location access to find things nearby</string>
    </edit-config>
    <edit-config target="NSLocationAlwaysUsageDescription" file="*-Info.plist" mode="merge">
        <string>need location access to find things nearby</string>
    </edit-config>


- cordova plugin list

- cordova build

### Requirements
- Requirements check results for android:
- Java JDK: installed 19.0.1
- Android SDK: installed true
- Android target: installed android-32,android-30
- Gradle: installed gradle-7.4.2\bin\gradle.BAT

NB. To develop with this beast of the devil you need to install Android Studio to test the build, but to create the build you need to download the Gradle binaries and the Android Command Line tools and set them into the path