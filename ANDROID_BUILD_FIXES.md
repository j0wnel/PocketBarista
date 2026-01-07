# Android Build Fixes - PocketBarista

This document outlines the critical fixes implemented to resolve build and linker errors encountered during the creation of the Android release APK for the PocketBarista project (React Native 0.83.1).

## 1. Resolved Network Timeouts
**Issue:** Large dependencies (specifically the `react-android` AAR) failed to download, resulting in `Read timed out` errors.
**Cause:** The Gradle `networkTimeout` was set to 10 seconds, which is insufficient for large artifact downloads or slower connections.
**Fix:** Increased the timeout to 3 minutes (180,000 ms) in `android/gradle/wrapper/gradle-wrapper.properties`.

## 2. Architecture Alignment (New Architecture)
**Issue:** Conflict between React Native core and third-party modules regarding the architecture type.
**Cause:** React Native 0.83 enables the **New Architecture (Fabric)** by default. However, `gradle.properties` had `newArchEnabled=false`. Third-party modules like `react-native-screens` respect this flag and attempted to build for the Old Architecture, creating a binary mismatch.
**Fix:** Set `newArchEnabled=true` in `android/gradle.properties` to ensure all modules build consistently using Fabric.

## 3. C++ Standard Library Linking Fix
**Issue:** Linker failures occurred in native modules (`react-native-gesture-handler`, `react-native-screens`) with errors such as `undefined symbol: operator delete(void*)`.
**Cause:** Native modules were failing to correctly link against the Android C++ Standard Library (`libc++_shared.so`).
**Fix:** Injected global CMake arguments into all library subprojects via the root `android/build.gradle` to force the use of the shared STL and the math library.

```gradle
subprojects {
    pluginManager.withPlugin("com.android.library") {
        android {
            defaultConfig {
                externalNativeBuild {
                    cmake {
                        arguments "-DANDROID_STL=c++_shared", 
                                  "-DCMAKE_SHARED_LINKER_FLAGS=-lc++_shared -lm"
                    }
                }
            }
        }
    }
}
```

## 4. Build Artifact Packaging
**Issue:** Potential conflicts when packaging shared libraries (`libc++_shared.so` and `libfbjni.so`) from multiple modules.
**Fix:** Added `packagingOptions` to `android/app/build.gradle` to pick the first occurrence of these libraries and prevent build-time crashes.

```gradle
packagingOptions {
    pickFirst '**/libc++_shared.so'
    pickFirst '**/libfbjni.so'
}
```

## 5. Build Cache Maintenance
**Action:** Performed deep cleans by deleting `android/build`, `android/app/build`, and `android/app/.cxx` directories.
**Reason:** C++ build artifacts are often cached in `.cxx` and are not always cleared by `./gradlew clean`. Manual deletion was necessary to ensure new CMake flags and architecture settings were applied to native code.
