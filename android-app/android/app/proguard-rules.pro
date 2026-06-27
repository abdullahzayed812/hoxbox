# React Native
-keep class com.facebook.react.** { *; }
-keep class com.facebook.hermes.** { *; }
-keep class com.facebook.jni.** { *; }

# Keep all classes that have JNI native methods.
# R8 with proguard-android-optimize.txt renames classes by default. Any class
# with a `native` method that uses static JNI naming (Java_pkg_Class_method)
# will fail at runtime with UnsatisfiedLinkError if the class is renamed.
-keepclasseswithmembernames,includedescriptorclasses class * {
    native <methods>;
}

# react-native-mmkv ships no consumer ProGuard rules. MmkvModule declares
# `private static native void nativeInstall(long, String)` and the compiled
# .so resolves it via the static JNI symbol
# Java_com_reactnativemmkv_MmkvModule_nativeInstall.
# Without this rule R8 renames MmkvModule, breaking the JNI lookup and
# throwing UnsatisfiedLinkError (not caught by `catch (Exception)` in
# MmkvModule.install()), which crashes the app before any screen renders.
-keep class com.reactnativemmkv.** { *; }

# Keep all React Native NativeModule implementations so the bridge can
# locate them by class name via reflection.
-keep class * extends com.facebook.react.bridge.ReactContextBaseJavaModule { *; }

# Honour @DoNotStrip annotations used throughout the React Native codebase.
-keep @interface com.facebook.proguard.annotations.DoNotStrip
-keep @interface com.facebook.proguard.annotations.KeepGettersAndSetters
-keep @com.facebook.proguard.annotations.DoNotStrip class *
-keepclassmembers class * {
    @com.facebook.proguard.annotations.DoNotStrip *;
    @com.facebook.proguard.annotations.KeepGettersAndSetters *;
}

# Hoxbox
-keep class tv.hoxbox.** { *; }

# Sentry
-keepattributes *Annotation*
-keepattributes SourceFile,LineNumberTable
-keep public class * extends java.lang.Exception
