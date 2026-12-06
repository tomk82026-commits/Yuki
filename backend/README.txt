YUKI ANDROID PROJECT — v0.1

This is an Android Studio project that wraps the Yuki anime companion prototype in a native Android WebView shell. It is source code, not a compiled APK.

BUILD ON A COMPUTER
1. Install Android Studio and Android SDK Platform 35.
2. Open this folder in Android Studio.
3. Let Gradle sync finish.
4. Choose Build > Build Bundle(s) / APK(s) > Build APK(s).
5. Android Studio will show the generated debug APK location.

BUILD ON ANDROID
Use a reputable Android IDE/build environment that supports Android Gradle Plugin 8.7.3, Gradle 8.9 and JDK 17. Open this project folder and run the app's assembleDebug task. Phone-based builds can be memory-intensive.

PROJECT DETAILS
- App label: Yuki
- Package: com.kaiserai.yuki
- Minimum Android: 6.0 (API 23)
- Target SDK: 35
- No special Android permissions are requested.

CURRENT LIMITATIONS
- Chat replies are demo replies, not a connected live AI model.
- Voice chat is not connected.
- Floating overlay over other apps is not implemented and requires a separate Android overlay service and explicit user permission.
- Outfit and room choices are prototype UI states.

Only install APKs you built yourself or obtained from a source you trust. This project does not include hidden tracking or overlay permissions.
